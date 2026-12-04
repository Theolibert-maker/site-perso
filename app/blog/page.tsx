import Link from "next/link";
import Card from "@/components/Card";

export default function Page() {
  return (
    <Card>
      <h1 className="text-3xl font-bold sm:text-4xl">Blog</h1>
      <p className="mt-2 text-[#555555] dark:text-zinc-400">No posts yet.</p>
      <Link
        href="/blog/new"
        className="mt-6 inline-block rounded bg-[#2f4a3a] px-4 py-2 text-white"
      >
        New post
      </Link>
    </Card>
  );
}