import Link from "next/link";
import Card from "@/components/Card";
import { deleteProject, getProjects } from "@/lib/projects";
import { isAdmin } from "@/lib/users";

export const instant = false;

export default async function PortfolioPage() {
  const projects = await getProjects();
  const admin = await isAdmin();
  return (
    <Card>
      <h1 className="text-3xl font-bold sm:text-4xl">Portfolio</h1>
      {projects.length === 0 && (
        <p className="mt-2 text-[#555555] dark:text-zinc-400">
          No projects yet.
        </p>
      )}
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <li
            key={project.id}
            className="flex flex-col gap-2 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800"
          >
            <h2 className="font-semibold">{project.title}</h2>
            <p className="flex-1 whitespace-pre-line text-sm text-[#555555] dark:text-zinc-400">
              {project.description}
            </p>
            <div className="flex items-center gap-4">
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#2f4a3a] underline dark:text-[#8fbfa3]"
                >
                  View project
                </a>
              )}
              {admin && (
                <Link
                  href={`/portfolio/edit/${project.id}`}
                  className="ml-auto text-sm underline"
                >
                  Edit
                </Link>
              )}
              {admin && (
                <form action={deleteProject.bind(null, project.id)}>
                  <button className="text-sm text-red-600 underline">
                    Delete
                  </button>
                </form>
              )}
            </div>
          </li>
        ))}
      </ul>
      {admin && (
        <Link
          href="/portfolio/new"
          className="mt-6 inline-block rounded bg-[#2f4a3a] px-4 py-2 text-white"
        >
          Add project
        </Link>
      )}
    </Card>
  );
}
