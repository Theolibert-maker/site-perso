import Card from "@/components/Card";
import Field from "@/components/Field";
import Button from "@/components/Button";

export default function Page() {
  return (
    <Card>
      <h1 className="text-3xl font-bold">New post</h1>
      <form className="mt-6 flex flex-col gap-4">
        <Field
          label="Title"
          name="title"
          className="flex flex-col gap-1 font-semibold"
          inputClassName="rounded border border-zinc-300 px-3 py-2 font-normal dark:border-zinc-700"
        />
        <label className="flex flex-col gap-1 font-semibold">
          Content
          <textarea
            name="content"
            rows={10}
            className="rounded border border-zinc-300 px-3 py-2 font-normal dark:border-zinc-700"
          />
        </label>
        <Button type="submit" className="sm:self-end">
          Publish
        </Button>
      </form>
    </Card>
  );
}