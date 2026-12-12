"use server";

import { randomBytes, scryptSync } from "node:crypto";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { usersTable } from "@/db/schema";

function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export async function registerUser(form: FormData) {
  const name = String(form.get("name") ?? "").trim();
  const email = String(form.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(form.get("password") ?? "");
  if (!name || !email.includes("@") || password.length < 8) {
    redirect("/register?error=invalid");
  }
  const users = await db
    .insert(usersTable)
    .values({ name, email, passwordHash: hashPassword(password) })
    .onConflictDoNothing()
    .returning({ id: usersTable.id });
  if (users.length === 0) {
    redirect("/register?error=taken");
  }
  redirect("/register?success=1");
}
