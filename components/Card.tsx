import { type ReactNode } from "react";

type CardProps = {
  children: ReactNode;
};

export default function Card(props: CardProps) {
  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-6 text-[#1e1e1e] sm:p-10">
      {props.children}
    </article>
  );
}