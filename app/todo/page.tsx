import { addTask, editTask, getTasks, removeTask } from "@/lib/tasks";

export const instant = false;

export default async function TodoApp() {
  const tasks = await getTasks();
  return (
    <>
      <form action={addTask}>
        <label>
          New task:{" "}
          <input
            name="title"
            className="rounded border border-zinc-300 px-2 py-1 dark:border-zinc-700"
          />
        </label>
        <button className="ml-2 rounded bg-[#2f4a3a] px-3 py-1 text-white">
          Submit
        </button>
      </form>
      <ul className="mt-4 flex flex-col gap-2">
        {tasks.map((task) => (
          <li key={task.id} className="flex items-center gap-2">
            <form action={editTask} className="flex items-center gap-2">
              <input type="hidden" name="id" value={task.id} />
              <input type="checkbox" name="done" defaultChecked={task.done} />
              <input
                name="title"
                defaultValue={task.title}
                className="rounded border border-zinc-300 px-2 py-1 dark:border-zinc-700"
              />
              <button className="text-sm underline">Save</button>
            </form>
            <form action={removeTask.bind(null, task.id)}>
              <button className="text-sm text-red-600 underline">
                Delete task
              </button>
            </form>
          </li>
        ))}
      </ul>
    </>
  );
}
