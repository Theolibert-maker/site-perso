import Card from "@/components/Card";
import ProjectFields from "@/components/ProjectFields";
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
        <ProjectFields />
        <Button type="submit" className="sm:self-end">
          Add
        </Button>
      </form>
    </Card>
  );
}
