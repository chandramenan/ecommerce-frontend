import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiBox, FiShoppingCart, FiUsers, FiTrendingUp } from "react-icons/fi";
import { getProducts } from "../../api/productAPI";
import { getAllOrders } from "../../api/orderAPI";
import { getAllUsers } from "../../api/userAPI";
import Loader from "../../components/Loader";
import StatusBadge from "../../components/StatusBadge";
import { formatCurrency, formatDate } from "../../utils/format";

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ products: 0, orders: 0, users: 0, revenue: 0 });
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    Promise.all([
      getProducts({ limit: 1 }),
      getAllOrders(),
      getAllUsers(),
    ])
      .then(([productsRes, ordersRes, usersRes]) => {
        const revenue = ordersRes.data
          .filter((o) => o.orderStatus !== "Cancelled")
          .reduce((sum, o) => sum + o.totalAmount, 0);
        setStats({
          products: productsRes.total,
          orders: ordersRes.count,
          users: usersRes.count,
          revenue,
        });
        setRecentOrders(ordersRes.data.slice(0, 6));
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader label="Loading dashboard" />;

  const cards = [
    { label: "Total revenue", value: formatCurrency(stats.revenue), icon: FiTrendingUp, tone: "bg-teal-100 text-teal-700" },
    { label: "Products", value: stats.products, icon: FiBox, tone: "bg-marigold-100 text-marigold-700" },
    { label: "Orders", value: stats.orders, icon: FiShoppingCart, tone: "bg-ink-100 text-ink-700" },
    { label: "Users", value: stats.users, icon: FiUsers, tone: "bg-clay/10 text-clay" },
  ];

  return (
    <div>
      <h1 className="mb-1 font-display text-2xl font-semibold text-ink-700">Dashboard</h1>
      <p className="mb-6 text-sm text-ink-400">A quick look at how the store is doing.</p>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map(({ label, value, icon: Icon, tone }) => (
          <div key={label} className="card p-5">
            <span className={`badge ${tone}`}>
              <Icon className="mr-1" /> {label}
            </span>
            <p className="mt-3 font-display text-2xl font-semibold text-ink-700">{value}</p>
          </div>
        ))}
      </div>

      <div className="card mt-8 p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg text-ink-700">Recent orders</h2>
          <Link to="/admin/orders" className="text-sm font-semibold text-marigold-600 hover:underline">
            View all
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-ink-100 text-xs uppercase tracking-wide text-ink-400">
                <th className="pb-2">Order</th>
                <th className="pb-2">Customer</th>
                <th className="pb-2">Date</th>
                <th className="pb-2">Status</th>
                <th className="pb-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((o) => (
                <tr key={o._id} className="border-b border-ink-50 last:border-0">
                  <td className="py-2.5 font-mono text-xs text-ink-500">#{o._id.slice(-8)}</td>
                  <td className="py-2.5 text-ink-700">{o.user?.name || "—"}</td>
                  <td className="py-2.5 text-ink-500">{formatDate(o.createdAt)}</td>
                  <td className="py-2.5"><StatusBadge status={o.orderStatus} /></td>
                  <td className="py-2.5 text-right font-mono text-ink-700">{formatCurrency(o.totalAmount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
