import { type ReactNode } from "react";

type CardProps = {
  children: ReactNode;
};

export default function Card(props: CardProps) {
  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-6 text-[#1e1e1e] sm:p-10 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
      {props.children}
    </article>
  );
}
