import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function Pagination({ page, totalPages, onChange }) {
  if (!totalPages || totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1
  );

  return (
    <div className="mt-8 flex items-center justify-center gap-1.5">
      <button
        className="btn-ghost !px-2.5"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        aria-label="Previous page"
      >
        <FiChevronLeft />
      </button>
      {pages.map((p, i) => {
        const prev = pages[i - 1];
        const gap = prev && p - prev > 1;
        return (
          <span key={p} className="flex items-center gap-1.5">
            {gap && <span className="px-1 text-ink-300">…</span>}
            <button
              onClick={() => onChange(p)}
              className={`h-9 w-9 rounded-full text-sm font-semibold transition ${
                p === page ? "bg-ink-700 text-sand-100" : "text-ink-500 hover:bg-ink-50"
              }`}
            >
              {p}
            </button>
          </span>
        );
      })}
      <button
        className="btn-ghost !px-2.5"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
        aria-label="Next page"
      >
        <FiChevronRight />
      </button>
    </div>
  );
}
