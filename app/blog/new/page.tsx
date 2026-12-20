import Card from "@/components/Card";
import PostFields from "@/components/PostFields";
import Button from "@/components/Button";
import LoginRequired from "@/components/LoginRequired";
import { createPost } from "@/lib/blog";
import { isAdmin } from "@/lib/users";

export const instant = false;

export default async function Page() {
  if (!(await isAdmin())) {
    return <LoginRequired />;
  }
  return (
    <Card>
      <h1 className="text-3xl font-bold">New post</h1>
      <form action={createPost} className="mt-6 flex flex-col gap-4">
        <PostFields />
        <Button type="submit" className="sm:self-end">
          Publish
        </Button>
      </form>
    </Card>
  );
}
