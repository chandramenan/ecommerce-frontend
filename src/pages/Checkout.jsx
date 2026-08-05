import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { placeOrder } from "../api/orderAPI";
import { selectCartItems, selectCartTotal, clearCart } from "../app/cartSlice";
import { formatCurrency } from "../utils/format";
import useAuth from "../hooks/useAuth";

const PAYMENT_METHODS = ["COD", "Card", "UPI", "NetBanking"];

export default function Checkout() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const { user } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [shippingAddress, setShippingAddress] = useState(user?.address || "");
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (items.length === 0) return <Navigate to="/cart" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!shippingAddress.trim()) {
      setError("Shipping address is required.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const payload = {
        products: items.map((i) => ({ product: i.product, quantity: i.quantity })),
        paymentMethod,
        shippingAddress: shippingAddress.trim(),
      };
      const res = await placeOrder(payload);
      dispatch(clearCart());
      toast.success("Order placed successfully!");
      navigate(`/order-success/${res.data._id}`);
    } catch (err) {
      toast.error(err.message || "Could not place order");
      setError(err.message || "Could not place order");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <h1 className="mb-6 font-display text-2xl font-semibold text-ink-700">Checkout</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
        <div className="card space-y-5 p-6">
          <div>
            <label className="label">Shipping address</label>
            <textarea
              rows={3}
              className="input"
              placeholder="House no, street, city, state, PIN code"
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
            />
          </div>

          <div>
            <label className="label">Payment method</label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {PAYMENT_METHODS.map((m) => (
                <button
                  type="button"
                  key={m}
                  onClick={() => setPaymentMethod(m)}
                  className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                    paymentMethod === m
                      ? "border-marigold-500 bg-marigold-100 text-ink-800"
                      : "border-ink-100 text-ink-500 hover:border-ink-300"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}
        </div>

        <div className="card h-fit p-5">
          <h2 className="mb-4 font-display text-lg text-ink-700">Order summary</h2>
          <ul className="max-h-56 space-y-2 overflow-y-auto text-sm text-ink-500">
            {items.map((i) => (
              <li key={i.product} className="flex justify-between gap-2">
                <span className="line-clamp-1">{i.name} × {i.quantity}</span>
                <span className="font-mono shrink-0">{formatCurrency(i.price * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t border-ink-100 pt-4 font-semibold text-ink-700">
            <span>Total</span>
            <span className="font-mono text-lg">{formatCurrency(total)}</span>
          </div>
          <button type="submit" disabled={submitting} className="btn-accent mt-5 w-full">
            {submitting ? "Placing order…" : "Place order"}
          </button>
        </div>
      </form>
    </div>
  );
}
