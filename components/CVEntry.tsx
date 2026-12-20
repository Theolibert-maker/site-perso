import { type ReactNode } from "react";

type CVEntryProps = {
  date: string;
  title: string;
  children: ReactNode;
};

export default function CVEntry(props: CVEntryProps) {
  return (
    <div className="mt-3 first:mt-0 sm:flex sm:gap-4">
      <p className="text-sm text-[#555555] sm:w-28 sm:shrink-0 sm:pt-0.5 dark:text-zinc-400">
        {props.date}
      </p>
      <div>
        <h3 className="font-semibold">{props.title}</h3>
        <ul className="list-disc pl-5">{props.children}</ul>
      </div>
    </div>
  );
}
