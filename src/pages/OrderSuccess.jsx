import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";
import { getOrderById } from "../api/orderAPI";
import Loader from "../components/Loader";
import { formatCurrency } from "../utils/format";

export default function OrderSuccess() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getOrderById(id)
      .then((res) => active && setOrder(res.data))
      .catch(() => {})
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <Loader label="Confirming order" />;

  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <FiCheckCircle className="mx-auto h-16 w-16 text-teal-600" />
      <h1 className="mt-4 font-display text-3xl font-semibold text-ink-700">Order placed!</h1>
      <p className="mt-2 text-ink-500">
        Thank you{order?.user ? "" : ""} — your order has been received and is being processed.
      </p>

      {order && (
        <div className="card mt-8 p-5 text-left">
          <div className="flex items-center justify-between text-sm">
            <span className="text-ink-400">Order ID</span>
            <span className="font-mono text-ink-700">{order._id}</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-ink-400">Total</span>
            <span className="font-mono font-semibold text-ink-700">{formatCurrency(order.totalAmount)}</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-ink-400">Payment method</span>
            <span className="text-ink-700">{order.paymentMethod}</span>
          </div>
        </div>
      )}

      <div className="mt-8 flex justify-center gap-3">
        <Link to="/orders" className="btn-outline">View my orders</Link>
        <Link to="/products" className="btn-accent">Continue shopping</Link>
      </div>
    </div>
  );
}
