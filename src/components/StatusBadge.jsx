import { statusTone } from "../utils/format";

export default function StatusBadge({ status }) {
  return (
    <span className={`badge ${statusTone[status] || "bg-ink-100 text-ink-600"}`}>{status}</span>
  );
}
