import { FiMinus, FiPlus } from "react-icons/fi";

export default function QuantitySelector({ value, onChange, max = 99, min = 1 }) {
  return (
    <div className="inline-flex items-center rounded-full border border-ink-100">
      <button
        type="button"
        className="flex h-9 w-9 items-center justify-center text-ink-500 disabled:text-ink-200"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
      >
        <FiMinus size={14} />
      </button>
      <span className="w-8 text-center text-sm font-semibold text-ink-700">{value}</span>
      <button
        type="button"
        className="flex h-9 w-9 items-center justify-center text-ink-500 disabled:text-ink-200"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
      >
        <FiPlus size={14} />
      </button>
    </div>
  );
}
