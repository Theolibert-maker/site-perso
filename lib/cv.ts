"use server";

import { asc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { cvEntriesTable } from "@/db/schema";
import { cvDefaults } from "@/lib/cvDefaults";
import { cvSections } from "@/lib/cvSections";
import { isAdmin } from "@/lib/users";

export async function getCvEntries() {
  return await db
    .select()
    .from(cvEntriesTable)
    .orderBy(asc(cvEntriesTable.position));
}

function readEntry(form: FormData) {
  return {
    section: String(form.get("section") ?? ""),
    date: String(form.get("date") ?? "").trim(),
    title: String(form.get("title") ?? "").trim(),
    details: String(form.get("details") ?? "").trim(),
    position: Number(form.get("position")) || 0,
  };
}

export async function addCvEntry(form: FormData) {
  if (!(await isAdmin())) {
    return;
  }
  const entry = readEntry(form);
  const sectionExists = cvSections.some((s) => s.name === entry.section);
  if (!sectionExists || !entry.title) {
    return;
  }
  await db.insert(cvEntriesTable).values(entry);
  revalidatePath("/cv/edit");
}

export async function editCvEntry(form: FormData) {
  if (!(await isAdmin())) {
    return;
  }
  const id = String(form.get("id"));
  const { date, title, details, position } = readEntry(form);
  if (!title) {
    return;
  }
  await db
    .update(cvEntriesTable)
    .set({ date, title, details, position })
    .where(eq(cvEntriesTable.id, id));
  revalidatePath("/cv/edit");
}

export async function deleteCvEntry(id: string) {
  if (!(await isAdmin())) {
    return;
  }
  await db.delete(cvEntriesTable).where(eq(cvEntriesTable.id, id));
  revalidatePath("/cv/edit");
}

export async function loadDefaultCv() {
  if (!(await isAdmin())) {
    return;
  }
  const existing = await db.select().from(cvEntriesTable).limit(1);
  if (existing.length === 0) {
    await db.insert(cvEntriesTable).values(cvDefaults);
  }
  revalidatePath("/cv/edit");
}
