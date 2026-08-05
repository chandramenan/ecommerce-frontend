import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from "react-icons/fi";
import { getProducts, deleteProduct } from "../../api/productAPI";
import Loader from "../../components/Loader";
import Pagination from "../../components/Pagination";
import EmptyState from "../../components/EmptyState";
import { formatCurrency } from "../../utils/format";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [deletingId, setDeletingId] = useState(null);

  const load = () => {
    setLoading(true);
    getProducts({ keyword, page, limit: 10, sort: "newest" })
      .then((res) => {
        setProducts(res.data);
        setTotalPages(res.totalPages);
      })
      .catch(() => toast.error("Could not load products"))
      .finally(() => setLoading(false));
  };

  useEffect(load, [page]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    load();
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    setDeletingId(id);
    try {
      await deleteProduct(id);
      toast.success("Product deleted");
      load();
    } catch (err) {
      toast.error(err.message || "Could not delete product");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink-700">Products</h1>
          <p className="text-sm text-ink-400">Create, edit, and remove catalog items.</p>
        </div>
        <Link to="/admin/products/new" className="btn-accent">
          <FiPlus /> Add product
        </Link>
      </div>

      <form onSubmit={handleSearch} className="mb-4 max-w-sm">
        <div className="relative">
          <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300" />
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search products…"
            className="input !pl-10"
          />
        </div>
      </form>

      {loading ? (
        <Loader label="Loading products" />
      ) : products.length === 0 ? (
        <EmptyState title="No products found" message="Try a different search or add your first product." />
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-sand-300">
              <tr className="text-xs uppercase tracking-wide text-ink-400">
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Rating</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-50">
              {products.map((p) => (
                <tr key={p._id}>
                  <td className="flex items-center gap-3 px-4 py-3">
                    <img src={p.image} alt={p.name} className="h-10 w-10 rounded-lg object-cover" />
                    <span className="line-clamp-1 font-medium text-ink-700">{p.name}</span>
                  </td>
                  <td className="px-4 py-3 text-ink-500">{p.category}</td>
                  <td className="px-4 py-3 font-mono text-ink-700">{formatCurrency(p.price)}</td>
                  <td className="px-4 py-3">
                    <span className={p.stock <= 0 ? "text-red-500" : "text-ink-600"}>{p.stock}</span>
                  </td>
                  <td className="px-4 py-3 text-ink-500">{p.rating?.toFixed(1) || "0.0"}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Link
                        to={`/admin/products/${p._id}/edit`}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-sand-300 text-ink-600 hover:bg-sand-400"
                      >
                        <FiEdit2 size={14} />
                      </Link>
                      <button
                        onClick={() => handleDelete(p._id, p.name)}
                        disabled={deletingId === p._id}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-red-50 text-red-500 hover:bg-red-100"
                      >
                        <FiTrash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pagination page={page} totalPages={totalPages} onChange={setPage} />
    </div>
  );
}
