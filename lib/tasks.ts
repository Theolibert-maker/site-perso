"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

const tasks: { title: string; done: boolean }[] = [];

export async function getTasks() {
  return tasks;
}

export async function createTask(form: FormData) {
  tasks.push({
    title: String(form.get("title")),
    done: false,
  });
  revalidatePath("/todo");
  redirect((await headers()).get("referer") ?? "/");
}

export async function deleteTask(id: number) {
  tasks.splice(id, 1);
  revalidatePath("/todo");
  redirect((await headers()).get("referer") ?? "/");
}
