import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { FiShoppingBag, FiZap, FiChevronRight } from "react-icons/fi";
import { getProductById, getProducts } from "../api/productAPI";
import RatingStars from "../components/RatingStars";
import QuantitySelector from "../components/QuantitySelector";
import ProductGrid from "../components/ProductGrid";
import Loader from "../components/Loader";
import { formatCurrency } from "../utils/format";
import { addToCart } from "../app/cartSlice";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    setLoading(true);
    setNotFound(false);
    setQty(1);
    getProductById(id)
      .then((res) => {
        if (!active) return;
        setProduct(res.data);
        return getProducts({ category: res.data.category, limit: 4 });
      })
      .then((res) => {
        if (!active || !res) return;
        setRelated(res.data.filter((p) => p._id !== id));
      })
      .catch(() => active && setNotFound(true))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <Loader label="Loading product" />;
  if (notFound || !product) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-2xl text-ink-700">Product not found</h1>
        <p className="mt-2 text-sm text-ink-400">It may have been removed or the link is incorrect.</p>
        <Link to="/products" className="btn-accent mt-6 inline-flex">Back to shop</Link>
      </div>
    );
  }

  const outOfStock = product.stock <= 0;

  const handleAdd = () => {
    dispatch(
      addToCart({
        product: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        stock: product.stock,
        quantity: qty,
      })
    );
    toast.success(`${product.name} added to cart`);
  };

  const handleBuyNow = () => {
    handleAdd();
    navigate("/checkout");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center gap-1 text-xs text-ink-400">
        <Link to="/products" className="hover:text-ink-700">Shop</Link>
        <FiChevronRight size={12} />
        <span className="text-ink-500">{product.category}</span>
        <FiChevronRight size={12} />
        <span className="line-clamp-1 text-ink-600">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="card overflow-hidden">
          <img src={product.image} alt={product.name} className="aspect-square w-full object-cover" />
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-marigold-600">
            {product.brand} · {product.category}
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-ink-700">{product.name}</h1>
          <div className="mt-2">
            <RatingStars rating={product.rating || 0} />
          </div>

          <p className="mt-5 font-mono text-4xl font-bold text-ink-700">
            {formatCurrency(product.price)}
          </p>
          <p className={`mt-1 text-sm font-medium ${outOfStock ? "text-red-500" : "text-teal-600"}`}>
            {outOfStock ? "Out of stock" : `${product.stock} in stock`}
          </p>

          <p className="mt-5 leading-relaxed text-ink-500">{product.description}</p>

          {!outOfStock && (
            <div className="mt-6 flex items-center gap-3">
              <QuantitySelector value={qty} onChange={setQty} max={product.stock} />
              <span className="text-sm text-ink-400">
                Subtotal: <span className="font-semibold text-ink-700">{formatCurrency(qty * product.price)}</span>
              </span>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={handleAdd} disabled={outOfStock} className="btn-outline">
              <FiShoppingBag /> Add to cart
            </button>
            <button onClick={handleBuyNow} disabled={outOfStock} className="btn-accent">
              <FiZap /> Buy now
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-4 font-display text-xl font-semibold text-ink-700">You might also like</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
