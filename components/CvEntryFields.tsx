import Field from "@/components/Field";

type CvEntryFieldsProps = {
  date?: string;
  title?: string;
  details?: string;
  position?: number;
};

const labelClass = "flex flex-col gap-1 text-sm font-semibold";
const inputClass =
  "rounded border border-zinc-300 px-2 py-1 font-normal dark:border-zinc-700";

export default function CvEntryFields(props: CvEntryFieldsProps) {
  return (
    <>
      <div className="grid gap-2 sm:grid-cols-[8rem_1fr_5rem]">
        <Field
          label="Date"
          name="date"
          defaultValue={props.date}
          className={labelClass}
          inputClassName={inputClass}
        />
        <Field
          label="Title"
          name="title"
          required
          defaultValue={props.title}
          className={labelClass}
          inputClassName={inputClass}
        />
        <Field
          label="Position"
          type="number"
          name="position"
          defaultValue={props.position ?? 0}
          className={labelClass}
          inputClassName={inputClass}
        />
      </div>
      <label className={labelClass}>
        Details
        <textarea
          name="details"
          rows={3}
          defaultValue={props.details}
          className={inputClass}
        />
      </label>
    </>
  );
}
