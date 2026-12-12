import Link from "next/link";
import Card from "@/components/Card";
import Field from "@/components/Field";
import Button from "@/components/Button";
import { registerUser } from "@/lib/users";

export const instant = false;

type RegisterPageProps = {
  searchParams: Promise<{ error?: string; success?: string }>;
};

export default async function RegisterPage(props: RegisterPageProps) {
  const { error, success } = await props.searchParams;
  return (
    <Card>
      <h1 className="text-3xl font-bold">Register</h1>
      {success && (
        <p className="mt-4 rounded bg-green-100 p-3 text-green-800 dark:bg-green-950 dark:text-green-200">
          Account created. You can now log in.
        </p>
      )}
      {error === "taken" && (
        <p className="mt-4 rounded bg-red-100 p-3 text-red-800 dark:bg-red-950 dark:text-red-200">
          This email is already registered.
        </p>
      )}
      {error === "invalid" && (
        <p className="mt-4 rounded bg-red-100 p-3 text-red-800 dark:bg-red-950 dark:text-red-200">
          Fill in every field. The password needs at least 8 characters.
        </p>
      )}
      <form action={registerUser} className="mt-6 flex max-w-sm flex-col gap-4">
        <Field
          label="Name"
          name="name"
          required
          autoComplete="name"
          className="flex flex-col gap-1 font-semibold"
          inputClassName="rounded border border-zinc-300 px-3 py-2 font-normal dark:border-zinc-700"
        />
        <Field
          label="Email"
          type="email"
          name="email"
          required
          autoComplete="email"
          className="flex flex-col gap-1 font-semibold"
          inputClassName="rounded border border-zinc-300 px-3 py-2 font-normal dark:border-zinc-700"
        />
        <Field
          label="Password"
          type="password"
          name="password"
          required
          minLength={8}
          autoComplete="new-password"
          className="flex flex-col gap-1 font-semibold"
          inputClassName="rounded border border-zinc-300 px-3 py-2 font-normal dark:border-zinc-700"
        />
        <Button type="submit">Create account</Button>
      </form>
      <p className="mt-4 text-sm">
        Already have an account?{" "}
        <Link href="/login" className="underline">
          Log in
        </Link>
      </p>
    </Card>
  );
}
