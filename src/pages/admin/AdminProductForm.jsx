import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { FiArrowLeft } from "react-icons/fi";
import { getProductById, createProduct, updateProduct } from "../../api/productAPI";
import Loader from "../../components/Loader";

const schema = Yup.object({
  name: Yup.string().trim().required("Name is required"),
  description: Yup.string().trim().required("Description is required"),
  category: Yup.string().trim().required("Category is required"),
  price: Yup.number().min(0, "Price cannot be negative").required("Price is required"),
  stock: Yup.number().min(0, "Stock cannot be negative").integer(),
  brand: Yup.string(),
  rating: Yup.number().min(0).max(5),
  image: Yup.string().url("Must be a valid URL"),
});

export default function AdminProductForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  const formik = useFormik({
    initialValues: {
      name: "",
      description: "",
      category: "",
      price: "",
      stock: 0,
      brand: "",
      rating: 0,
      image: "",
    },
    validationSchema: schema,
    onSubmit: async (values) => {
      setSaving(true);
      const payload = {
        ...values,
        price: Number(values.price),
        stock: Number(values.stock),
        rating: Number(values.rating),
        image: values.image || undefined,
      };
      try {
        if (isEdit) {
          await updateProduct(id, payload);
          toast.success("Product updated");
        } else {
          await createProduct(payload);
          toast.success("Product created");
        }
        navigate("/admin/products");
      } catch (err) {
        toast.error(err.message || "Could not save product");
      } finally {
        setSaving(false);
      }
    },
  });

  useEffect(() => {
    if (!isEdit) return;
    getProductById(id)
      .then((res) => {
        const p = res.data;
        formik.setValues({
          name: p.name,
          description: p.description,
          category: p.category,
          price: p.price,
          stock: p.stock,
          brand: p.brand || "",
          rating: p.rating || 0,
          image: p.image || "",
        });
      })
      .catch(() => toast.error("Could not load product"))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading) return <Loader label="Loading product" />;

  return (
    <div className="mx-auto max-w-2xl">
      <Link to="/admin/products" className="mb-4 inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-ink-700">
        <FiArrowLeft /> Back to products
      </Link>
      <h1 className="mb-6 font-display text-2xl font-semibold text-ink-700">
        {isEdit ? "Edit product" : "Add a new product"}
      </h1>

      <form onSubmit={formik.handleSubmit} className="card space-y-4 p-6">
        <div>
          <label className="label">Name</label>
          <input className="input" {...formik.getFieldProps("name")} />
          {formik.touched.name && formik.errors.name && <p className="mt-1 text-xs text-red-500">{formik.errors.name}</p>}
        </div>
        <div>
          <label className="label">Description</label>
          <textarea rows={3} className="input" {...formik.getFieldProps("description")} />
          {formik.touched.description && formik.errors.description && (
            <p className="mt-1 text-xs text-red-500">{formik.errors.description}</p>
          )}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Category</label>
            <input className="input" {...formik.getFieldProps("category")} />
            {formik.touched.category && formik.errors.category && (
              <p className="mt-1 text-xs text-red-500">{formik.errors.category}</p>
            )}
          </div>
          <div>
            <label className="label">Brand</label>
            <input className="input" {...formik.getFieldProps("brand")} />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="label">Price (₹)</label>
            <input type="number" step="0.01" className="input" {...formik.getFieldProps("price")} />
            {formik.touched.price && formik.errors.price && <p className="mt-1 text-xs text-red-500">{formik.errors.price}</p>}
          </div>
          <div>
            <label className="label">Stock</label>
            <input type="number" className="input" {...formik.getFieldProps("stock")} />
          </div>
          <div>
            <label className="label">Rating (0–5)</label>
            <input type="number" step="0.1" min="0" max="5" className="input" {...formik.getFieldProps("rating")} />
          </div>
        </div>
        <div>
          <label className="label">Image URL</label>
          <input className="input" placeholder="https://…" {...formik.getFieldProps("image")} />
          {formik.touched.image && formik.errors.image && <p className="mt-1 text-xs text-red-500">{formik.errors.image}</p>}
          <p className="mt-1 text-[11px] text-ink-300">
            No image upload endpoint exists on the backend — paste a hosted image URL. Leave blank to use the
            backend's placeholder image.
          </p>
        </div>
        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? "Saving…" : isEdit ? "Save changes" : "Create product"}
        </button>
      </form>
    </div>
  );
}
