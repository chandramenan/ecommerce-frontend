import { Link } from "react-router-dom";

export default function EmptyState({ icon: Icon, title, message, actionLabel, actionTo }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl2 border border-dashed border-ink-200 bg-white/60 px-6 py-16 text-center">
      {Icon && <Icon className="h-10 w-10 text-ink-300" />}
      <h3 className="font-display text-xl text-ink-700">{title}</h3>
      {message && <p className="max-w-sm text-sm text-ink-400">{message}</p>}
      {actionLabel && actionTo && (
        <Link to={actionTo} className="btn-accent mt-2">
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
