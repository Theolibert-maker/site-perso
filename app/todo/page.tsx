import { createTask, deleteTask, getTasks } from "@/lib/tasks";

export default async function TodoApp() {
  const tasks = await getTasks();
  return (
    <>
      <form action={createTask}>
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
      <ul className="mt-4 list-disc pl-5">
        {tasks.map((task, id) => (
          <li key={id}>
            <form action={deleteTask.bind(null, id)}>
              {task.title}{" "}
              <button className="ml-2 text-sm text-red-600 underline">
                Delete task
              </button>
            </form>
          </li>
        ))}
      </ul>
    </>
  );
}
