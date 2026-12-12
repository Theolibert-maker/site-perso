"use server";

import { db } from "@/db";
import { projectsTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/users";

export async function getProjects() {
  return await db.select().from(projectsTable);
}

export async function createProject(form: FormData) {
  if (!(await isAdmin())) {
    return;
  }
  const title = String(form.get("title") ?? "").trim();
  const description = String(form.get("description") ?? "").trim();
  const link = String(form.get("link") ?? "").trim();
  if (!title || !description) {
    return;
  }
  if (link && !link.startsWith("https://") && !link.startsWith("http://")) {
    return;
  }
  await db
    .insert(projectsTable)
    .values({ title, description, link: link || null });
  redirect("/portfolio");
}

export async function deleteProject(id: string) {
  if (!(await isAdmin())) {
    return;
  }
  await db.delete(projectsTable).where(eq(projectsTable.id, id));
  redirect("/portfolio");
}
