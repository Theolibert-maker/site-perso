import Link from "next/link";

export default function Page() {
  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-6 text-[#1e1e1e] sm:p-10">
      <h1 className="text-3xl font-bold sm:text-4xl">Blog</h1>
      <p className="mt-2 text-[#555555]">No posts yet.</p>
      <Link
        href="/blog/new"
        className="mt-6 inline-block rounded bg-[#2f4a3a] px-4 py-2 text-white"
      >
        New post
      </Link>
    </article>
  );
}