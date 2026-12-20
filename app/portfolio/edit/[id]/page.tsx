import { notFound } from "next/navigation";
import Card from "@/components/Card";
import ProjectFields from "@/components/ProjectFields";
import Button from "@/components/Button";
import LoginRequired from "@/components/LoginRequired";
import { editProject, getProject } from "@/lib/projects";
import { isAdmin } from "@/lib/users";

export const instant = false;

type EditProjectPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditProjectPage(props: EditProjectPageProps) {
  if (!(await isAdmin())) {
    return <LoginRequired />;
  }
  const id = (await props.params).id;
  const project = await getProject(id);
  if (!project) {
    notFound();
  }
  return (
    <Card>
      <h1 className="text-3xl font-bold">Edit project</h1>
      <form action={editProject} className="mt-6 flex flex-col gap-4">
        <input type="hidden" name="id" value={project.id} />
        <ProjectFields
          title={project.title}
          description={project.description}
          link={project.link}
        />
        <Button type="submit" className="sm:self-end">
          Save
        </Button>
      </form>
    </Card>
  );
}
