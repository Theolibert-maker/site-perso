export const cvSections = [
  { name: "Education", layout: "entries" },
  { name: "Military", layout: "list" },
  { name: "Experience", layout: "entries" },
  { name: "Projects", layout: "entries" },
  { name: "Skills", layout: "rows" },
  { name: "Sports", layout: "text" },
] as const;

export const layoutHints = {
  entries: "Date, title and details (one line = one bullet).",
  list: "Title only: each entry is one bullet.",
  rows: "Title = label on the left, details = text on the right.",
  text: "Title only: shown as a sentence.",
};
