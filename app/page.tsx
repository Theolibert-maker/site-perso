import Link from "next/link";

export default function Page() {
  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-6 text-[#1e1e1e] sm:p-10">
      <h1 className="text-3xl font-bold sm:text-4xl">Théo Libert</h1>
      <p className="mt-1 text-[#2f4a3a]">ADJ COC – RMA, Promotion 66II</p>
      <p className="mt-4">
        Industrial engineering student in electronics at ECAM Brussels and
        officer cadet at the Royal Military Academy. Welcome to my personal
        website.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/cv"
          className="rounded bg-[#2f4a3a] px-4 py-2 text-center text-white"
        >
          See my CV
        </Link>
        <Link
          href="/blog"
          className="rounded border border-[#2f4a3a] px-4 py-2 text-center text-[#2f4a3a]"
        >
          Read my blog
        </Link>
      </div>
    </article>
  );
}