import Card from "@/components/Card";
import Button from "@/components/Button";
import LoginRequired from "@/components/LoginRequired";
import { addTask, editTask, getTasks, removeTask } from "@/lib/tasks";
import { isAdmin } from "@/lib/users";

export const instant = false;

export default async function TodoApp() {
  if (!(await isAdmin())) {
    return <LoginRequired />;
  }
  const tasks = await getTasks();
  return (
    <Card>
      <h1 className="text-3xl font-bold sm:text-4xl">To-do</h1>
      <form action={addTask} className="mt-6 flex items-end gap-2">
        <label className="flex flex-1 flex-col gap-1 font-semibold">
          New task
          <input
            name="title"
            required
            className="rounded border border-zinc-300 px-3 py-2 font-normal dark:border-zinc-700"
          />
        </label>
        <Button type="submit">Add</Button>
      </form>
      {tasks.length === 0 && (
        <p className="mt-4 text-[#555555] dark:text-zinc-400">No tasks yet.</p>
      )}
      <ul className="mt-4">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex items-center gap-4 border-b border-zinc-200 py-3 dark:border-zinc-800"
          >
            <form action={editTask} className="flex flex-1 items-center gap-2">
              <input type="hidden" name="id" value={task.id} />
              <input type="checkbox" name="done" defaultChecked={task.done} />
              <input
                name="title"
                defaultValue={task.title}
                required
                className="flex-1 rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700"
              />
              <button className="text-sm underline">Save</button>
            </form>
            <form action={removeTask.bind(null, task.id)}>
              <button className="text-sm text-red-600 underline">Delete</button>
            </form>
          </li>
        ))}
      </ul>
    </Card>
  );
}
