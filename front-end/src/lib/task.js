export const STATUSES = [
  { value: "Todo", label: "To Do", color: "text-secondary" },
  { value: "InProgress", label: "In Progress", color: "text-warning" },
  { value: "Done", label: "Done", color: "text-success" },
];


export function statusMeta(status) {
  return STATUSES.find((item) => item.value === status) || STATUSES[0];
}

export function formatDate(value) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function categoryName(task) {
  if (!task?.categoryId) return "—";
  if (typeof task.categoryId === "object") return task.categoryId.name;
  return "—";
}
