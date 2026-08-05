import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { FiShoppingBag } from "react-icons/fi";
import { toast } from "react-toastify";
import RatingStars from "./RatingStars";
import { formatCurrency } from "../utils/format";
import { addToCart } from "../app/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const outOfStock = product.stock <= 0;

  const handleAdd = (e) => {
    e.preventDefault();
    if (outOfStock) return;
    dispatch(
      addToCart({
        product: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        stock: product.stock,
        quantity: 1,
      })
    );
    toast.success(`${product.name} added to cart`);
  };

  return (
    <Link
      to={`/products/${product._id}`}
      className="card group flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className="relative aspect-square overflow-hidden bg-sand-300">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          loading="lazy"
        />
        {outOfStock && (
          <span className="badge absolute left-3 top-3 bg-ink-700 text-sand-100">Out of stock</span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-marigold-600">
          {product.category}
        </p>
        <h3 className="line-clamp-2 font-display text-base font-medium leading-snug text-ink-700">
          {product.name}
        </h3>
        <RatingStars rating={product.rating || 0} />
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="font-mono text-lg font-semibold text-ink-700">
            {formatCurrency(product.price)}
          </span>
          <button
            onClick={handleAdd}
            disabled={outOfStock}
            className="btn-accent !px-3 !py-2 disabled:bg-ink-100 disabled:text-ink-300"
            aria-label="Add to cart"
          >
            <FiShoppingBag />
          </button>
        </div>
      </div>
    </Link>
  );
}
