import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiTrash2, FiShoppingBag } from "react-icons/fi";
import { selectCartItems, selectCartTotal, updateQuantity, removeFromCart } from "../app/cartSlice";
import QuantitySelector from "../components/QuantitySelector";
import EmptyState from "../components/EmptyState";
import { formatCurrency } from "../utils/format";
import useAuth from "../hooks/useAuth";

export default function Cart() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <EmptyState
          icon={FiShoppingBag}
          title="Your cart is empty"
          message="Browse the shop and add something you like."
          actionLabel="Start shopping"
          actionTo="/products"
        />
      </div>
    );
  }

  const handleCheckout = () => {
    navigate(isAuthenticated ? "/checkout" : "/login", {
      state: !isAuthenticated ? { from: { pathname: "/checkout" } } : undefined,
    });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <h1 className="mb-6 font-display text-2xl font-semibold text-ink-700">Your cart</h1>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.product} className="card flex items-center gap-4 p-4">
              <img src={item.image} alt={item.name} className="h-20 w-20 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <Link to={`/products/${item.product}`} className="line-clamp-1 font-medium text-ink-700 hover:text-marigold-600">
                  {item.name}
                </Link>
                <p className="mt-1 font-mono text-sm text-ink-500">{formatCurrency(item.price)}</p>
              </div>
              <QuantitySelector
                value={item.quantity}
                max={item.stock}
                onChange={(q) => dispatch(updateQuantity({ product: item.product, quantity: q }))}
              />
              <p className="w-24 text-right font-mono font-semibold text-ink-700">
                {formatCurrency(item.price * item.quantity)}
              </p>
              <button
                onClick={() => dispatch(removeFromCart(item.product))}
                className="text-ink-300 hover:text-red-500"
                aria-label="Remove item"
              >
                <FiTrash2 />
              </button>
            </div>
          ))}
        </div>

        <div className="card h-fit p-5">
          <h2 className="mb-4 font-display text-lg text-ink-700">Order summary</h2>
          <div className="space-y-2 text-sm text-ink-500">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-mono text-ink-700">{formatCurrency(total)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="font-mono text-teal-600">Free</span>
            </div>
          </div>
          <div className="mt-4 flex justify-between border-t border-ink-100 pt-4 font-semibold text-ink-700">
            <span>Total</span>
            <span className="font-mono text-lg">{formatCurrency(total)}</span>
          </div>
          <button onClick={handleCheckout} className="btn-accent mt-5 w-full">
            Proceed to checkout
          </button>
        </div>
      </div>
    </div>
  );
}
