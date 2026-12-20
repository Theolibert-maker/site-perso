import Link from "next/link";
import Card from "@/components/Card";
export default function Page() {
  return (
    <Card>
      <h1 className="text-3xl font-bold sm:text-4xl">Théo Libert</h1>
      <p className="mt-1 text-[#2f4a3a] dark:text-[#8fbfa3]">
        ADJ COC – RMA, Promotion 66II
      </p>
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
          className="rounded border border-[#2f4a3a] px-4 py-2 text-center text-[#2f4a3a] dark:border-[#8fbfa3] dark:text-[#8fbfa3]"
        >
          Read my blog
        </Link>
      </div>
    </Card>
  );
}
