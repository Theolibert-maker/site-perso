import Link from "next/link";
import Card from "@/components/Card";
import Field from "@/components/Field";
import Button from "@/components/Button";
import { getCurrentUser, login, logout } from "@/lib/users";

export const instant = false;

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function Page(props: LoginPageProps) {
  const user = await getCurrentUser();
  const { error } = await props.searchParams;
  if (user) {
    return (
      <Card>
        <h1 className="text-3xl font-bold">Login</h1>
        <p className="mt-4">
          You are logged in as <strong>{user}</strong>.
        </p>
        <form action={logout} className="mt-6">
          <Button type="submit">Log out</Button>
        </form>
      </Card>
    );
  }
  return (
    <Card>
      <h1 className="text-3xl font-bold">Login</h1>
      {error && (
        <p className="mt-4 rounded bg-red-100 p-3 text-red-800 dark:bg-red-950 dark:text-red-200">
          Wrong email or password.
        </p>
      )}
      <form action={login} className="mt-6 flex max-w-sm flex-col gap-4">
        <Field
          label="Email"
          type="email"
          name="login"
          required
          autoComplete="username"
          className="flex flex-col gap-1 font-semibold"
          inputClassName="rounded border border-zinc-300 px-3 py-2 font-normal dark:border-zinc-700"
        />
        <Field
          label="Password"
          type="password"
          name="password"
          required
          autoComplete="current-password"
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
