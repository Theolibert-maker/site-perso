import { notFound } from "next/navigation";
import Card from "@/components/Card";
import PostFields from "@/components/PostFields";
import Button from "@/components/Button";
import LoginRequired from "@/components/LoginRequired";
import { editPost, getPost } from "@/lib/blog";
import { isAdmin } from "@/lib/users";

export const instant = false;

type EditPostPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditPostPage(props: EditPostPageProps) {
  if (!(await isAdmin())) {
    return <LoginRequired />;
  }
  const id = (await props.params).id;
  const post = await getPost(id);
  if (!post) {
    notFound();
  }
  return (
    <Card>
      <h1 className="text-3xl font-bold">Edit post</h1>
      <form action={editPost} className="mt-6 flex flex-col gap-4">
        <input type="hidden" name="id" value={post.id} />
        <PostFields title={post.title} content={post.content} />
        <Button type="submit" className="sm:self-end">
          Save
        </Button>
      </form>
    </Card>
  );
}
