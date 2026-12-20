import Field from "@/components/Field";

type PostFieldsProps = {
  title?: string;
  content?: string;
};

const labelClass = "flex flex-col gap-1 font-semibold";
const inputClass =
  "rounded border border-zinc-300 px-3 py-2 font-normal dark:border-zinc-700";

export default function PostFields(props: PostFieldsProps) {
  return (
    <>
      <Field
        label="Title"
        name="title"
        defaultValue={props.title}
        required
        className={labelClass}
        inputClassName={inputClass}
      />
      <label className={labelClass}>
        Content
        <textarea
          name="content"
          rows={10}
          defaultValue={props.content}
          required
          className={inputClass}
        />
      </label>
    </>
  );
}
