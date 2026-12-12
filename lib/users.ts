"use server";

import { hash } from "bcryptjs";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { usersTable } from "@/db/schema";

export async function register(form: FormData) {
  const login = String(form.get("login") ?? "")
    .trim()
    .toLowerCase();
  const password = String(form.get("password") ?? "");
  if (!login.includes("@") || login.length > 40 || password.length < 8) {
    redirect("/register?error=invalid");
  }
  const users = await db
    .insert(usersTable)
    .values({ login, password: await hash(password, 10) })
    .onConflictDoNothing()
    .returning({ id: usersTable.id });
  if (users.length === 0) {
    redirect("/register?error=taken");
  }
  redirect("/register?success=1");
}
