import { NavLink, Outlet, Link } from "react-router-dom";
import { FiGrid, FiBox, FiShoppingCart, FiUsers, FiArrowLeft } from "react-icons/fi";

const links = [
  { to: "/admin", label: "Overview", icon: FiGrid, end: true },
  { to: "/admin/products", label: "Products", icon: FiBox },
  { to: "/admin/orders", label: "Orders", icon: FiShoppingCart },
  { to: "/admin/users", label: "Users", icon: FiUsers },
];

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-sand-200">
      <aside className="hidden w-60 shrink-0 border-r border-ink-100 bg-ink-700 px-4 py-6 text-sand-100 md:block">
        <Link to="/" className="mb-8 flex items-center gap-2 px-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-marigold-500 font-display text-ink-800">
            அ
          </span>
          <span className="font-display text-lg font-semibold">Angadi Admin</span>
        </Link>
        <nav className="flex flex-col gap-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive ? "bg-marigold-500 text-ink-800" : "text-ink-200 hover:bg-ink-600"
                }`
              }
            >
              <Icon /> {label}
            </NavLink>
          ))}
        </nav>
        <Link
          to="/"
          className="mt-8 flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-ink-300 hover:text-marigold-400"
        >
          <FiArrowLeft /> Back to store
        </Link>
      </aside>
      <div className="flex-1">
        <div className="border-b border-ink-100 bg-white px-4 py-3 md:hidden">
          <div className="flex gap-3 overflow-x-auto">
            {links.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `shrink-0 rounded-full px-3 py-1.5 text-sm font-medium ${
                    isActive ? "bg-ink-700 text-sand-100" : "bg-sand-300 text-ink-600"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
        </div>
        <div className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
