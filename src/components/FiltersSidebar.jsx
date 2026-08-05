const CATEGORIES = [
  "Electronics",
  "Fashion",
  "Home & Kitchen",
  "Books",
  "Beauty",
  "Sports",
  "Toys",
  "Grocery",
];

export default function FiltersSidebar({ filters, onChange, onClear }) {
  const set = (patch) => onChange({ ...filters, ...patch });

  return (
    <aside className="card h-fit space-y-6 p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg text-ink-700">Filters</h3>
        <button onClick={onClear} className="text-xs font-semibold text-marigold-600 hover:underline">
          Clear all
        </button>
      </div>

      <div>
        <p className="label">Category</p>
        <div className="space-y-1.5">
          <label className="flex items-center gap-2 text-sm text-ink-600">
            <input
              type="radio"
              name="category"
              checked={!filters.category}
              onChange={() => set({ category: "" })}
            />
            All categories
          </label>
          {CATEGORIES.map((c) => (
            <label key={c} className="flex items-center gap-2 text-sm text-ink-600">
              <input
                type="radio"
                name="category"
                checked={filters.category === c}
                onChange={() => set({ category: c })}
              />
              {c}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="label">Price range (₹)</p>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min="0"
            placeholder="Min"
            className="input !py-2"
            value={filters.minPrice}
            onChange={(e) => set({ minPrice: e.target.value })}
          />
          <span className="text-ink-300">–</span>
          <input
            type="number"
            min="0"
            placeholder="Max"
            className="input !py-2"
            value={filters.maxPrice}
            onChange={(e) => set({ maxPrice: e.target.value })}
          />
        </div>
      </div>

      <div>
        <p className="label">Minimum rating</p>
        <div className="flex gap-1.5">
          {[4, 3, 2, 1].map((r) => (
            <button
              key={r}
              onClick={() => set({ rating: filters.rating === String(r) ? "" : String(r) })}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                filters.rating === String(r)
                  ? "bg-marigold-500 text-ink-800"
                  : "bg-sand-300 text-ink-500 hover:bg-sand-400"
              }`}
            >
              {r}★+
            </button>
          ))}
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-ink-600">
        <input
          type="checkbox"
          checked={filters.inStock === "true"}
          onChange={(e) => set({ inStock: e.target.checked ? "true" : "" })}
        />
        In stock only
      </label>
    </aside>
  );
}
