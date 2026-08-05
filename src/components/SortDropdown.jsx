const OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "priceAsc", label: "Price: low to high" },
  { value: "priceDesc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
];

export default function SortDropdown({ value, onChange }) {
  return (
    <select
      value={value || "newest"}
      onChange={(e) => onChange(e.target.value)}
      className="input !w-auto !py-2 text-sm"
    >
      {OPTIONS.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
