import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiShoppingBag, FiUser, FiSearch, FiMenu, FiX, FiLogOut, FiGrid } from "react-icons/fi";
import useAuth from "../hooks/useAuth";
import { selectCartCount } from "../app/cartSlice";
import { logout } from "../app/authSlice";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const { isAuthenticated, isAdmin, user } = useAuth();
  const cartCount = useSelector(selectCartCount);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(query.trim() ? `/products?keyword=${encodeURIComponent(query.trim())}` : "/products");
    setOpen(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 bg-sand-100/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink-700 font-display text-lg text-marigold-400">
            அ
          </span>
          <span className="font-display text-xl font-semibold text-ink-700">Angadi</span>
        </Link>

        <form onSubmit={handleSearch} className="hidden flex-1 items-center md:flex">
          <div className="relative w-full max-w-xl">
            <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-300" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for products, brands, categories…"
              className="input !rounded-full !pl-11"
            />
          </div>
        </form>

        <nav className="ml-auto hidden items-center gap-1 md:flex">
          <Link to="/products" className="btn-ghost">
            Shop
          </Link>
          {isAdmin && (
            <Link to="/admin" className="btn-ghost">
              <FiGrid /> Admin
            </Link>
          )}
          {isAuthenticated ? (
            <>
              <Link to="/orders" className="btn-ghost">
                Orders
              </Link>
              <Link to="/profile" className="btn-ghost">
                <FiUser /> {user?.name?.split(" ")[0] || "Profile"}
              </Link>
              <button onClick={handleLogout} className="btn-ghost">
                <FiLogOut /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost">
                Login
              </Link>
              <Link to="/register" className="btn-outline">
                Sign up
              </Link>
            </>
          )}
          <Link to="/cart" className="btn-accent relative ml-1">
            <FiShoppingBag />
            Cart
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-ink-700 text-[11px] font-bold text-sand-100">
                {cartCount}
              </span>
            )}
          </Link>
        </nav>

        <button
          className="ml-auto rounded-full p-2 text-ink-700 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-ink-100 bg-sand-100 px-4 pb-4 pt-2 md:hidden">
          <form onSubmit={handleSearch} className="mb-3">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products…"
              className="input"
            />
          </form>
          <div className="flex flex-col gap-1">
            <Link to="/products" onClick={() => setOpen(false)} className="btn-ghost !justify-start">
              Shop
            </Link>
            <Link to="/cart" onClick={() => setOpen(false)} className="btn-ghost !justify-start">
              Cart ({cartCount})
            </Link>
            {isAdmin && (
              <Link to="/admin" onClick={() => setOpen(false)} className="btn-ghost !justify-start">
                Admin dashboard
              </Link>
            )}
            {isAuthenticated ? (
              <>
                <Link to="/orders" onClick={() => setOpen(false)} className="btn-ghost !justify-start">
                  My orders
                </Link>
                <Link to="/profile" onClick={() => setOpen(false)} className="btn-ghost !justify-start">
                  Profile
                </Link>
                <button onClick={handleLogout} className="btn-ghost !justify-start">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="btn-ghost !justify-start">
                  Login
                </Link>
                <Link to="/register" onClick={() => setOpen(false)} className="btn-ghost !justify-start">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
