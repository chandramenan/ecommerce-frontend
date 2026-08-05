import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { getAllOrders, updateOrderStatus } from "../../api/orderAPI";
import Loader from "../../components/Loader";
import EmptyState from "../../components/EmptyState";
import StatusBadge from "../../components/StatusBadge";
import { formatCurrency, formatDate } from "../../utils/format";

const STATUSES = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const load = () => {
    setLoading(true);
    getAllOrders(statusFilter ? { status: statusFilter } : {})
      .then((res) => setOrders(res.data))
      .catch(() => toast.error("Could not load orders"))
      .finally(() => setLoading(false));
  };

  useEffect(load, [statusFilter]);

  const handleStatusChange = async (id, orderStatus) => {
    setUpdatingId(id);
    try {
      await updateOrderStatus(id, orderStatus);
      toast.success("Order status updated");
      load();
    } catch (err) {
      toast.error(err.message || "Could not update status");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink-700">Orders</h1>
          <p className="text-sm text-ink-400">Track and update every order in the store.</p>
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input !w-auto">
          <option value="">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <Loader label="Loading orders" />
      ) : orders.length === 0 ? (
        <EmptyState title="No orders found" message="Orders will appear here once customers start buying." />
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-sand-300">
              <tr className="text-xs uppercase tracking-wide text-ink-400">
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Update</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-50">
              {orders.map((o) => (
                <tr key={o._id}>
                  <td className="px-4 py-3">
                    <Link to={`/orders/${o._id}`} className="font-mono text-xs text-ink-500 hover:text-marigold-600">
                      #{o._id.slice(-8)}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-ink-700">{o.user?.name || "—"}</p>
                    <p className="text-xs text-ink-400">{o.user?.email}</p>
                  </td>
                  <td className="px-4 py-3 text-ink-500">{formatDate(o.createdAt)}</td>
                  <td className="px-4 py-3 font-mono text-ink-700">{formatCurrency(o.totalAmount)}</td>
                  <td className="px-4 py-3"><StatusBadge status={o.orderStatus} /></td>
                  <td className="px-4 py-3">
                    <select
                      value={o.orderStatus}
                      disabled={updatingId === o._id}
                      onChange={(e) => handleStatusChange(o._id, e.target.value)}
                      className="input !w-auto !py-1.5 text-xs ml-auto block"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
