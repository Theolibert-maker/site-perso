"use server";

import { db } from "@/db";
import { postsTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/users";

export async function getPosts() {
  return await db.select().from(postsTable);
}

export async function getPost(id: string) {
  try {
    const posts = await db
      .select()
      .from(postsTable)
      .where(eq(postsTable.id, id));
    return posts[0];
  } catch {
    return undefined;
  }
}

export async function createPost(form: FormData) {
  if (!(await isAdmin())) {
    return;
  }
  const title = String(form.get("title") ?? "").trim();
  const content = String(form.get("content") ?? "").trim();
  if (!title || !content) {
    return;
  }
  const posts = await db
    .insert(postsTable)
    .values({ title, content })
    .returning();
  redirect(`/blog/${posts[0].id}`);
}

export async function editPost(form: FormData) {
  if (!(await isAdmin())) {
    return;
  }
  const id = String(form.get("id"));
  const title = String(form.get("title") ?? "").trim();
  const content = String(form.get("content") ?? "").trim();
  if (!title || !content) {
    return;
  }
  await db
    .update(postsTable)
    .set({ title, content })
    .where(eq(postsTable.id, id));
  redirect(`/blog/${id}`);
}

export async function deletePost(id: string) {
  if (!(await isAdmin())) {
    return;
  }
  await db.delete(postsTable).where(eq(postsTable.id, id));
  redirect("/blog");
}
