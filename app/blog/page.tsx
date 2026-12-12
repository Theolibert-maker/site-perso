import Link from "next/link";
import Card from "@/components/Card";
import { deletePost, getPosts } from "@/lib/blog";
import { isAdmin } from "@/lib/users";

export const instant = false;

export default async function Page() {
  const posts = await getPosts();
  const admin = await isAdmin();
  return (
    <Card>
      <h1 className="text-3xl font-bold sm:text-4xl">Blog</h1>
      {posts.length === 0 && (
        <p className="mt-2 text-[#555555] dark:text-zinc-400">No posts yet.</p>
      )}
      <ul className="mt-4">
        {posts.map((post) => (
          <li
            key={post.id}
            className="flex items-center justify-between gap-4 border-b border-zinc-200 py-3 dark:border-zinc-800"
          >
            <Link
              href={`/blog/${post.id}`}
              className="font-semibold hover:underline"
            >
              {post.title}
            </Link>
            {admin && (
              <form action={deletePost.bind(null, post.id)}>
                <button className="text-sm text-red-600 underline">
                  Delete
                </button>
              </form>
            )}
          </li>
        ))}
      </ul>
      {admin && (
        <Link
          href="/blog/new"
          className="mt-6 inline-block rounded bg-[#2f4a3a] px-4 py-2 text-white"
        >
          New post
        </Link>
      )}
    </Card>
  );
}
