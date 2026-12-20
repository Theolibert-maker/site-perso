import { type ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button(props: ButtonProps) {
  const { className, ...buttonProps } = props;
  return (
    <button
      className={`rounded bg-[#2f4a3a] px-4 py-2 text-white ${className ?? ""}`}
      {...buttonProps}
    />
  );
}
