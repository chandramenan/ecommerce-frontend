import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-ink-100 bg-ink-700 text-sand-200">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <p className="font-display text-xl font-semibold text-sand-100">Angadi</p>
          <p className="mt-2 text-sm text-ink-200">
            A local marketplace, built one order at a time from Bengaluru.
          </p>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-300">Shop</p>
          <ul className="space-y-2 text-sm text-ink-200">
            <li><Link to="/products" className="hover:text-marigold-400">All products</Link></li>
            <li><Link to="/products?sort=newest" className="hover:text-marigold-400">New arrivals</Link></li>
            <li><Link to="/products?sort=rating" className="hover:text-marigold-400">Top rated</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-300">Account</p>
          <ul className="space-y-2 text-sm text-ink-200">
            <li><Link to="/orders" className="hover:text-marigold-400">My orders</Link></li>
            <li><Link to="/profile" className="hover:text-marigold-400">Profile settings</Link></li>
            <li><Link to="/cart" className="hover:text-marigold-400">Cart</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-300">About</p>
          <ul className="space-y-2 text-sm text-ink-200">
            <li>Built with the MERN stack</li>
            <li>Node.js · Express · MongoDB</li>
            <li>React · Redux Toolkit</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-600 px-4 py-4 text-center text-xs text-ink-300 sm:px-6">
        © {new Date().getFullYear()} Angadi. Built for demo purposes.
      </div>
    </footer>
  );
}
