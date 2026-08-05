import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FiSearch, FiFilter, FiX } from "react-icons/fi";
import { getProducts } from "../api/productAPI";
import ProductGrid from "../components/ProductGrid";
import Pagination from "../components/Pagination";
import FiltersSidebar from "../components/FiltersSidebar";
import SortDropdown from "../components/SortDropdown";
import Loader from "../components/Loader";

const emptyFilters = { category: "", minPrice: "", maxPrice: "", rating: "", inStock: "" };

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [keywordInput, setKeywordInput] = useState(searchParams.get("keyword") || "");

  const filters = useMemo(
    () => ({
      category: searchParams.get("category") || "",
      minPrice: searchParams.get("minPrice") || "",
      maxPrice: searchParams.get("maxPrice") || "",
      rating: searchParams.get("rating") || "",
      inStock: searchParams.get("inStock") || "",
    }),
    [searchParams]
  );
  const keyword = searchParams.get("keyword") || "";
  const sort = searchParams.get("sort") || "newest";
  const page = Number(searchParams.get("page") || 1);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const params = { ...filters, keyword, sort, page, limit: 12 };
    Object.keys(params).forEach((k) => !params[k] && delete params[k]);

    getProducts(params)
      .then((res) => {
        if (!active) return;
        setProducts(res.data);
        setMeta({ page: res.page, totalPages: res.totalPages, total: res.total });
      })
      .catch(() => active && setProducts([]))
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [filters, keyword, sort, page]);

  const updateParams = (patch) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(patch).forEach(([k, v]) => {
      if (v) next.set(k, v);
      else next.delete(k);
    });
    if (!("page" in patch)) next.delete("page");
    setSearchParams(next);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink-700">Shop all products</h1>
          <p className="text-sm text-ink-400">{meta.total} items{keyword && ` for "${keyword}"`}</p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateParams({ keyword: keywordInput });
          }}
          className="flex gap-2"
        >
          <div className="relative">
            <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300" />
            <input
              value={keywordInput}
              onChange={(e) => setKeywordInput(e.target.value)}
              placeholder="Search products…"
              className="input !w-64 !pl-10"
            />
          </div>
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="btn-outline lg:hidden"
          >
            <FiFilter />
          </button>
          <SortDropdown value={sort} onChange={(v) => updateParams({ sort: v })} />
        </form>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_1fr]">
        <div className="hidden lg:block">
          <FiltersSidebar
            filters={filters}
            onChange={(f) => updateParams(f)}
            onClear={() => updateParams(emptyFilters)}
          />
        </div>

        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div className="absolute inset-0 bg-ink-900/40" onClick={() => setMobileFiltersOpen(false)} />
            <div className="relative ml-auto h-full w-80 overflow-y-auto bg-sand-100 p-4">
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="mb-3 ml-auto flex h-8 w-8 items-center justify-center rounded-full bg-sand-300"
              >
                <FiX />
              </button>
              <FiltersSidebar
                filters={filters}
                onChange={(f) => updateParams(f)}
                onClear={() => updateParams(emptyFilters)}
              />
            </div>
          </div>
        )}

        <div>
          {loading ? (
            <Loader label="Fetching products" />
          ) : (
            <>
              <ProductGrid products={products} />
              <Pagination page={meta.page} totalPages={meta.totalPages} onChange={(p) => updateParams({ page: p })} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
