import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { getOrderById, cancelOrder } from "../api/orderAPI";
import Loader from "../components/Loader";
import StatusBadge from "../components/StatusBadge";
import { formatCurrency, formatDate } from "../utils/format";

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    getOrderById(id)
      .then((res) => setOrder(res.data))
      .catch((err) => setError(err.message || "Order not found"))
      .finally(() => setLoading(false));
  };

  useEffect(load, [id]);

  const handleCancel = async () => {
    setCancelling(true);
    try {
      await cancelOrder(id);
      toast.success("Order cancelled");
      load();
    } catch (err) {
      toast.error(err.message || "Could not cancel order");
    } finally {
      setCancelling(false);
    }
  };

  if (loading) return <Loader label="Loading order" />;
  if (error || !order) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <h1 className="font-display text-2xl text-ink-700">{error || "Order not found"}</h1>
        <Link to="/orders" className="btn-accent mt-6 inline-flex">Back to orders</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <Link to="/orders" className="text-sm text-ink-400 hover:text-ink-700">← Back to orders</Link>

      <div className="card mt-4 p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono text-xs text-ink-400">#{order._id}</p>
            <p className="mt-1 text-sm text-ink-500">Placed on {formatDate(order.createdAt)}</p>
          </div>
          <StatusBadge status={order.orderStatus} />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <p className="label">Shipping address</p>
            <p className="text-sm text-ink-600">{order.shippingAddress}</p>
          </div>
          <div>
            <p className="label">Payment method</p>
            <p className="text-sm text-ink-600">{order.paymentMethod}</p>
          </div>
        </div>

        <div className="mt-6 divide-y divide-ink-100 border-t border-ink-100">
          {order.products.map((item, idx) => (
            <div key={idx} className="flex items-center gap-4 py-3">
              <img
                src={item.product?.image}
                alt={item.product?.name}
                className="h-14 w-14 rounded-lg object-cover"
              />
              <div className="min-w-0 flex-1">
                {item.product?._id ? (
                  <Link to={`/products/${item.product._id}`} className="line-clamp-1 font-medium text-ink-700 hover:text-marigold-600">
                    {item.product?.name || "Product"}
                  </Link>
                ) : (
                  <p className="text-ink-700">{item.product?.name || "Product no longer available"}</p>
                )}
                <p className="text-xs text-ink-400">Qty {item.quantity} × {formatCurrency(item.price)}</p>
              </div>
              <p className="font-mono font-semibold text-ink-700">{formatCurrency(item.price * item.quantity)}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex justify-between border-t border-ink-100 pt-4 font-semibold text-ink-700">
          <span>Total</span>
          <span className="font-mono text-lg">{formatCurrency(order.totalAmount)}</span>
        </div>

        {!["Delivered", "Cancelled"].includes(order.orderStatus) && (
          <button
            onClick={handleCancel}
            disabled={cancelling}
            className="btn-outline mt-6 !text-red-500 hover:!border-red-400"
          >
            {cancelling ? "Cancelling…" : "Cancel this order"}
          </button>
        )}
      </div>
    </div>
  );
}
