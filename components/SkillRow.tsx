import { type ReactNode } from "react";

type SkillRowProps = {
  label: string;
  children: ReactNode;
};

export default function SkillRow(props: SkillRowProps) {
  return (
    <div className="mt-2 first:mt-0 sm:flex sm:gap-4">
      <p className="font-semibold sm:w-28 sm:shrink-0">{props.label}</p>
      <p>{props.children}</p>
    </div>
  );
}
