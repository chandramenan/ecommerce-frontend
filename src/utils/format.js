export const formatCurrency = (amount = 0) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export const formatDate = (dateString) =>
  new Date(dateString).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export const statusTone = {
  Pending: "bg-marigold-100 text-marigold-700",
  Processing: "bg-ink-100 text-ink-700",
  Shipped: "bg-teal-100 text-teal-700",
  Delivered: "bg-teal-100 text-teal-700",
  Cancelled: "bg-red-100 text-red-700",
};
