import Link from "next/link";
import Card from "@/components/Card";
import Field from "@/components/Field";
import Button from "@/components/Button";

export default function Page() {
  return (
    <Card>
      <h1 className="text-3xl font-bold">Login</h1>
      <form className="mt-6 flex max-w-sm flex-col gap-4">
        <Field
          label="Email"
          type="email"
          name="email"
          className="flex flex-col gap-1 font-semibold"
          inputClassName="rounded border border-zinc-300 px-3 py-2 font-normal dark:border-zinc-700"
        />
        <Field
          label="Password"
          type="password"
          name="password"
          className="flex flex-col gap-1 font-semibold"
          inputClassName="rounded border border-zinc-300 px-3 py-2 font-normal dark:border-zinc-700"
        />
        <Button type="submit">Log in</Button>
      </form>
      <p className="mt-4 text-sm">
        No account yet?{" "}
        <Link href="/register" className="underline">
          Register
        </Link>
      </p>
    </Card>
  );
}