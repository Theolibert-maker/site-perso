"use server";

import { compare, hash } from "bcryptjs";
import { eq } from "drizzle-orm";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { db } from "@/db";
import { usersTable } from "@/db/schema";

const secret = process.env.SECRET;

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

export async function login(form: FormData) {
  const login = String(form.get("login") ?? "")
    .trim()
    .toLowerCase();
  const password = String(form.get("password") ?? "");
  const users = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.login, login));
  const loggedIn =
    users.length > 0 ? await compare(password, users[0].password) : false;
  if (!loggedIn) {
    redirect("/login?error=1");
  }
  if (!secret) {
    throw new Error("SECRET is not set");
  }
  const signature = await hash(secret + login, 10);
  const cookieStore = await cookies();
  cookieStore.set("session", `${login};${signature}`, {
    httpOnly: true,
    sameSite: "lax",
  });
  redirect((await headers()).get("referer") ?? "/");
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
  redirect("/login");
}

export async function getCurrentUser() {
  await connection();
  const cookieStore = await cookies();
  const session = cookieStore.get("session");
  if (!session || !secret) {
    return null;
  }
  const [login, signature] = session.value.split(";");
  if (!login || !signature) {
    return null;
  }
  const correct = await compare(secret + login, signature);
  return correct ? login : null;
}

export async function isAdmin() {
  const user = await getCurrentUser();
  return user !== null && user === process.env.ADMIN_LOGIN;
}
