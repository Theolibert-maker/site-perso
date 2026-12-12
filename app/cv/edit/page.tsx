import Link from "next/link";
import Button from "@/components/Button";
import Card from "@/components/Card";
import CvEntryFields from "@/components/CvEntryFields";
import LoginRequired from "@/components/LoginRequired";
import Section from "@/components/Section";
import {
  addCvEntry,
  deleteCvEntry,
  editCvEntry,
  getCvEntries,
  loadDefaultCv,
} from "@/lib/cv";
import { cvSections, layoutHints } from "@/lib/cvSections";
import { isAdmin } from "@/lib/users";

export const instant = false;

export default async function EditCvPage() {
  if (!(await isAdmin())) {
    return <LoginRequired />;
  }
  const entries = await getCvEntries();
  return (
    <Card>
      <Link
        href="/cv"
        className="text-sm text-[#555555] hover:underline dark:text-zinc-400"
      >
        ← Back to CV
      </Link>
      <h1 className="mt-2 text-3xl font-bold">Edit CV</h1>

      {entries.length === 0 && (
        <form action={loadDefaultCv} className="mt-4 flex items-center gap-4">
          <p>The CV is empty.</p>
          <Button type="submit">Load my current CV</Button>
        </form>
      )}

      {cvSections.map((section) => (
        <Section key={section.name} title={section.name}>
          <p className="text-sm text-[#555555] dark:text-zinc-400">
            {layoutHints[section.layout]}
          </p>
          {entries
            .filter((entry) => entry.section === section.name)
            .map((entry) => (
              <div
                key={entry.id}
                className="mt-3 rounded-lg border border-zinc-200 p-3 dark:border-zinc-800"
              >
                <form action={editCvEntry} className="flex flex-col gap-2">
                  <input type="hidden" name="id" value={entry.id} />
                  <CvEntryFields
                    date={entry.date}
                    title={entry.title}
                    details={entry.details}
                    position={entry.position}
                  />
                  <Button type="submit" className="self-start">
                    Save
                  </Button>
                </form>
                <form
                  action={deleteCvEntry.bind(null, entry.id)}
                  className="mt-2"
                >
                  <button className="text-sm text-red-600 underline">
                    Delete
                  </button>
                </form>
              </div>
            ))}
          <details className="mt-3">
            <summary className="cursor-pointer text-sm font-semibold">
              Add an entry to {section.name}
            </summary>
            <form action={addCvEntry} className="mt-2 flex flex-col gap-2">
              <input type="hidden" name="section" value={section.name} />
              <CvEntryFields />
              <Button type="submit" className="self-start">
                Add
              </Button>
            </form>
          </details>
        </Section>
      ))}
    </Card>
  );
}
