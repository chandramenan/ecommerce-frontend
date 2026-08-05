import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { getProducts } from "../api/productAPI";
import { getRecommendations } from "../api/recommendationAPI";
import ProductGrid from "../components/ProductGrid";
import Loader from "../components/Loader";
import useAuth from "../hooks/useAuth";

const CATEGORIES = [
  { name: "Electronics", emoji: "📱" },
  { name: "Fashion", emoji: "👗" },
  { name: "Home & Kitchen", emoji: "🍳" },
  { name: "Books", emoji: "📚" },
  { name: "Beauty", emoji: "💄" },
  { name: "Sports", emoji: "🏸" },
];

export default function Home() {
  const [trending, setTrending] = useState([]);
  const [newest, setNewest] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated, user } = useAuth();

  useEffect(() => {
    let active = true;

    const tasks = [
      getProducts({ sort: "rating", limit: 8 }).then((res) => active && setTrending(res.data)),
      getProducts({ sort: "newest", limit: 8 }).then((res) => active && setNewest(res.data)),
    ];

    if (isAuthenticated && user?._id) {
      tasks.push(
        getRecommendations(user._id)
          .then((res) => active && setRecommended(res.data))
          .catch(() => {})
      );
    }

    Promise.all(tasks).finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [isAuthenticated, user]);

  return (
    <div>
      <section className="relative overflow-hidden bg-ink-700">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-marigold-500/20 blur-3xl" />
        <div className="absolute -bottom-32 left-0 h-72 w-72 rounded-full bg-teal-500/20 blur-3xl" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-20 sm:px-6 md:py-28">
          <p className="badge bg-marigold-500 text-ink-800">Bengaluru's local marketplace</p>
          <h1 className="max-w-2xl font-display text-4xl font-semibold leading-tight text-sand-100 md:text-6xl">
            Everything the neighbourhood needs, in one <span className="text-marigold-400">angadi</span>.
          </h1>
          <p className="max-w-xl text-lg text-ink-200">
            Browse thousands of products across electronics, fashion, home essentials and more —
            with fast local delivery and easy returns.
          </p>
          <div className="flex gap-3">
            <Link to="/products" className="btn-accent">
              Start shopping <FiArrowRight />
            </Link>
            <Link to="/products?sort=rating" className="btn border border-sand-100/30 text-sand-100 hover:bg-sand-100/10">
              Top rated picks
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {CATEGORIES.map((c) => (
            <Link
              key={c.name}
              to={`/products?category=${encodeURIComponent(c.name)}`}
              className="card flex flex-col items-center gap-2 p-4 text-center transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <span className="text-2xl">{c.emoji}</span>
              <span className="text-xs font-medium text-ink-600">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {loading ? (
        <Loader label="Loading Angadi" />
      ) : (
        <div className="mx-auto max-w-7xl space-y-16 px-4 pb-20 sm:px-6">
          {recommended.length > 0 && (
            <section>
              <SectionHeader title="Recommended for you" subtitle="Based on your past orders" />
              <ProductGrid products={recommended} />
            </section>
          )}

          <section>
            <SectionHeader title="Trending now" subtitle="Highest rated across the store" link="/products?sort=rating" />
            <ProductGrid products={trending} />
          </section>

          <section>
            <SectionHeader title="New arrivals" subtitle="Freshly added to the shelves" link="/products?sort=newest" />
            <ProductGrid products={newest} />
          </section>
        </div>
      )}
    </div>
  );
}

function SectionHeader({ title, subtitle, link }) {
  return (
    <div className="mb-5 flex items-end justify-between">
      <div>
        <h2 className="font-display text-2xl font-semibold text-ink-700">{title}</h2>
        <p className="text-sm text-ink-400">{subtitle}</p>
      </div>
      {link && (
        <Link to={link} className="hidden text-sm font-semibold text-marigold-600 hover:underline sm:inline">
          View all
        </Link>
      )}
    </div>
  );
}
