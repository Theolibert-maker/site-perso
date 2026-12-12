import Link from "next/link";
import CVEntry from "@/components/CVEntry";
import Section from "@/components/Section";
import SkillRow from "@/components/SkillRow";
import Card from "@/components/Card";
import { getCvEntries } from "@/lib/cv";
import { cvSections } from "@/lib/cvSections";
import { isAdmin } from "@/lib/users";

export const instant = false;

function toLines(text: string) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "");
}

export default async function Page() {
  const entries = await getCvEntries();
  const admin = await isAdmin();
  return (
    <Card>
      <header>
        <h1 className="text-3xl font-bold sm:text-4xl">Théo Libert</h1>
        <p className="mt-1 text-[#2f4a3a] dark:text-[#8fbfa3]">
          ADJ COC – RMA, Promotion 66II
        </p>
        <p className="mt-1 text-sm text-[#555555] dark:text-zinc-400">
          Brussels, Belgium ·{" "}
          <a href="mailto:theo.libert@icloud.com" className="underline">
            theo.libert@icloud.com
          </a>
        </p>
      </header>

      {entries.length === 0 && (
        <p className="mt-6 text-[#555555] dark:text-zinc-400">
          The CV is empty.
        </p>
      )}

      {cvSections.map((section) => {
        const sectionEntries = entries.filter(
          (entry) => entry.section === section.name,
        );
        if (sectionEntries.length === 0) {
          return null;
        }
        return (
          <Section key={section.name} title={section.name}>
            {section.layout === "entries" &&
              sectionEntries.map((entry) => (
                <CVEntry key={entry.id} date={entry.date} title={entry.title}>
                  {toLines(entry.details).map((line, index) => (
                    <li key={index}>{line}</li>
                  ))}
                </CVEntry>
              ))}
            {section.layout === "list" && (
              <ul className="list-disc pl-5">
                {sectionEntries.map((entry) => (
                  <li key={entry.id}>{entry.title}</li>
                ))}
              </ul>
            )}
            {section.layout === "rows" &&
              sectionEntries.map((entry) => (
                <SkillRow key={entry.id} label={entry.title}>
                  {entry.details}
                </SkillRow>
              ))}
            {section.layout === "text" &&
              sectionEntries.map((entry) => (
                <p key={entry.id}>{entry.title}</p>
              ))}
          </Section>
        );
      })}

      {admin && (
        <Link
          href="/cv/edit"
          className="mt-8 inline-block text-sm text-[#555555] underline dark:text-zinc-400"
        >
          Edit CV
        </Link>
      )}
    </Card>
  );
}
