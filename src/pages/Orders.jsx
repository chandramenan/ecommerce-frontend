import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FiPackage } from "react-icons/fi";
import { getMyOrders, cancelOrder } from "../api/orderAPI";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import StatusBadge from "../components/StatusBadge";
import { formatCurrency, formatDate } from "../utils/format";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  const load = () => {
    setLoading(true);
    getMyOrders()
      .then((res) => setOrders(res.data))
      .catch(() => toast.error("Could not load your orders"))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleCancel = async (id) => {
    setCancellingId(id);
    try {
      await cancelOrder(id);
      toast.success("Order cancelled");
      load();
    } catch (err) {
      toast.error(err.message || "Could not cancel order");
    } finally {
      setCancellingId(null);
    }
  };

  if (loading) return <Loader label="Loading your orders" />;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <h1 className="mb-6 font-display text-2xl font-semibold text-ink-700">My orders</h1>

      {orders.length === 0 ? (
        <EmptyState
          icon={FiPackage}
          title="No orders yet"
          message="Once you place an order, it'll show up here."
          actionLabel="Start shopping"
          actionTo="/products"
        />
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-xs text-ink-400">#{order._id}</p>
                  <p className="text-sm text-ink-500">{formatDate(order.createdAt)}</p>
                </div>
                <StatusBadge status={order.orderStatus} />
              </div>

              <div className="mt-4 flex -space-x-3">
                {order.products.slice(0, 5).map((item, idx) => (
                  <img
                    key={idx}
                    src={item.product?.image}
                    alt={item.product?.name}
                    className="h-12 w-12 rounded-full border-2 border-white object-cover"
                  />
                ))}
                {order.products.length > 5 && (
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-sand-300 text-xs font-semibold text-ink-500">
                    +{order.products.length - 5}
                  </span>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono font-semibold text-ink-700">{formatCurrency(order.totalAmount)}</p>
                <div className="flex gap-2">
                  <Link to={`/orders/${order._id}`} className="btn-outline !px-4 !py-2 text-sm">
                    View details
                  </Link>
                  {!["Delivered", "Cancelled"].includes(order.orderStatus) && (
                    <button
                      onClick={() => handleCancel(order._id)}
                      disabled={cancellingId === order._id}
                      className="btn-ghost !px-4 !py-2 text-sm text-red-500 hover:bg-red-50"
                    >
                      {cancellingId === order._id ? "Cancelling…" : "Cancel"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
