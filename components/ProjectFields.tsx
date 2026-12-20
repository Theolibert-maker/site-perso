import Field from "@/components/Field";

type ProjectFieldsProps = {
  title?: string;
  description?: string;
  link?: string | null;
};

const labelClass = "flex flex-col gap-1 font-semibold";
const inputClass =
  "rounded border border-zinc-300 px-3 py-2 font-normal dark:border-zinc-700";

export default function ProjectFields(props: ProjectFieldsProps) {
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
        Description
        <textarea
          name="description"
          rows={5}
          defaultValue={props.description}
          required
          className={inputClass}
        />
      </label>
      <Field
        label="Link (optional)"
        type="url"
        name="link"
        defaultValue={props.link ?? ""}
        placeholder="https://github.com/..."
        pattern="https?://.+"
        className={labelClass}
        inputClassName={inputClass}
      />
    </>
  );
}
