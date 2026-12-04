"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

type Post = { id: number; title: string; content: string };

const posts: Post[] = [];
let nextId = 1;

export async function getPosts() {
  return posts;
}

export async function getPost(id: number) {
  return posts.find((post) => post.id === id);
}

export async function createPost(form: FormData) {
  const title = String(form.get("title") ?? "").trim();
  const content = String(form.get("content") ?? "").trim();
  if (!title || !content) {
    return;
  }
  const post = { id: nextId++, title, content };
  posts.push(post);
  revalidatePath("/blog");
  redirect(`/blog/${post.id}`);
}

export async function editPost(form: FormData) {
  const id = Number(form.get("id"));
  const title = String(form.get("title") ?? "").trim();
  const content = String(form.get("content") ?? "").trim();
  const post = posts.find((post) => post.id === id);
  if (!post || !title || !content) {
    return;
  }
  post.title = title;
  post.content = content;
  revalidatePath("/blog");
  revalidatePath(`/blog/${id}`);
  redirect(`/blog/${id}`);
}

export async function deletePost(id: number) {
  const index = posts.findIndex((post) => post.id === id);
  if (index !== -1) {
    posts.splice(index, 1);
  }
  revalidatePath("/blog");
  redirect("/blog");
}
