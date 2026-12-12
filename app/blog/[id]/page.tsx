import Link from "next/link";
import { notFound } from "next/navigation";
import Card from "@/components/Card";
import { getPost } from "@/lib/blog";
import { isAdmin } from "@/lib/users";

export const instant = false;

type BlogPostPageProps = {
  params: Promise<{ id: string }>;
};

export default async function BlogPostPage(props: BlogPostPageProps) {
  const id = (await props.params).id;
  const post = await getPost(id);
  if (!post) {
    notFound();
  }
  const admin = await isAdmin();
  return (
    <Card>
      <Link
        href="/blog"
        className="text-sm text-[#555555] hover:underline dark:text-zinc-400"
      >
        ← Back to blog
      </Link>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{post.title}</h1>
      <p className="mt-4 whitespace-pre-line">{post.content}</p>
      {admin && (
        <Link
          href={`/blog/edit/${post.id}`}
          className="mt-6 inline-block rounded border border-[#2f4a3a] px-4 py-2 text-[#2f4a3a] dark:border-[#8fbfa3] dark:text-[#8fbfa3]"
        >
          Edit
        </Link>
      )}
    </Card>
  );
}
