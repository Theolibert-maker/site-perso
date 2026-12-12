import Card from "@/components/Card";
import Field from "@/components/Field";
import Button from "@/components/Button";
import LoginRequired from "@/components/LoginRequired";
import { createProject } from "@/lib/projects";
import { isAdmin } from "@/lib/users";

export const instant = false;

export default async function NewProjectPage() {
  if (!(await isAdmin())) {
    return <LoginRequired />;
  }
  return (
    <Card>
      <h1 className="text-3xl font-bold">New project</h1>
      <form action={createProject} className="mt-6 flex flex-col gap-4">
        <Field
          label="Title"
          name="title"
          required
          className="flex flex-col gap-1 font-semibold"
          inputClassName="rounded border border-zinc-300 px-3 py-2 font-normal dark:border-zinc-700"
        />
        <label className="flex flex-col gap-1 font-semibold">
          Description
          <textarea
            name="description"
            rows={5}
            required
            className="rounded border border-zinc-300 px-3 py-2 font-normal dark:border-zinc-700"
          />
        </label>
        <Field
          label="Link (optional)"
          type="url"
          name="link"
          placeholder="https://github.com/..."
          pattern="https?://.+"
          className="flex flex-col gap-1 font-semibold"
          inputClassName="rounded border border-zinc-300 px-3 py-2 font-normal dark:border-zinc-700"
        />
        <Button type="submit" className="sm:self-end">
          Add
        </Button>
      </form>
    </Card>
  );
}
