import { statusMeta } from "../lib/task";

export default function StatusBadge({ status }) {
  const meta = statusMeta(status);

  return <span className={`text-xs font-medium ${meta.color}`}>{meta.label}</span>;
}
