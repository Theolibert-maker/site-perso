import { type ReactNode } from "react";

type SectionProps = {
  title: string;
  children: ReactNode;
};

export default function Section(props: SectionProps) {
  return (
    <section className="mt-6">
      <h2 className="border-b border-[#2f4a3a] pb-1 text-sm font-bold uppercase tracking-wide text-[#2f4a3a] dark:border-[#8fbfa3] dark:text-[#8fbfa3]">
        {props.title}
      </h2>
      <div className="mt-3">{props.children}</div>
    </section>
  );
}
