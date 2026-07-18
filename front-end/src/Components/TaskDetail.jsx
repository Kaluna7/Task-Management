import { categoryName, formatDate } from "../lib/task";
import StatusBadge from "./StatusBadge";

export default function TaskDetail({ task }) {
  if (!task) return null;

  const rows = [
    { label: "Judul", value: task.title },
    {
      label: "Deskripsi",
      value: task.description?.trim() || "Tidak ada deskripsi",
    },
    { label: "Kategori", value: categoryName(task) },
    { label: "Status", value: <StatusBadge status={task.status} /> },
    { label: "Due Date", value: formatDate(task.dueDate) },
    {
      label: "Dibuat",
      value: formatDate(task.createAt || task.createdAt),
    },
  ];

  return (
    <dl className="space-y-3">
      {rows.map((row) => (
        <div key={row.label} className="border-b border-border pb-3 last:border-0 last:pb-0">
          <dt className="text-xs text-secondary">{row.label}</dt>
          <dd className="mt-1 text-sm text-text">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
