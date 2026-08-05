import { FaStar, FaRegStar } from "react-icons/fa";

export default function RatingStars({ rating = 0, size = 14, showValue = true }) {
  const rounded = Math.round(rating);
  return (
    <div className="flex items-center gap-1">
      <div className="flex text-marigold-500">
        {Array.from({ length: 5 }).map((_, i) =>
          i < rounded ? <FaStar key={i} size={size} /> : <FaRegStar key={i} size={size} />
        )}
      </div>
      {showValue && <span className="text-xs font-medium text-ink-400">{rating.toFixed(1)}</span>}
    </div>
  );
}
