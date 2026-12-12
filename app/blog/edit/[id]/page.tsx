import { notFound } from "next/navigation";
import Card from "@/components/Card";
import Field from "@/components/Field";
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
        <Field
          label="Title"
          name="title"
          defaultValue={post.title}
          required
          className="flex flex-col gap-1 font-semibold"
          inputClassName="rounded border border-zinc-300 px-3 py-2 font-normal dark:border-zinc-700"
        />
        <label className="flex flex-col gap-1 font-semibold">
          Content
          <textarea
            name="content"
            rows={10}
            defaultValue={post.content}
            required
            className="rounded border border-zinc-300 px-3 py-2 font-normal dark:border-zinc-700"
          />
        </label>
        <Button type="submit" className="sm:self-end">
          Save
        </Button>
      </form>
    </Card>
  );
}
