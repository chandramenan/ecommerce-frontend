import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { registerUser } from "../api/authAPI";
import { setCredentials } from "../app/authSlice";

const schema = Yup.object({
  name: Yup.string().trim().required("Name is required"),
  email: Yup.string().email("Enter a valid email").required("Email is required"),
  password: Yup.string().min(6, "At least 6 characters").required("Password is required"),
  phone: Yup.string(),
  address: Yup.string(),
  role: Yup.string().oneOf(["User", "Admin"]),
});

export default function Register() {
  const [submitting, setSubmitting] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { name: "", email: "", password: "", phone: "", address: "", role: "User" },
    validationSchema: schema,
    onSubmit: async (values) => {
      setSubmitting(true);
      try {
        const res = await registerUser(values);
        dispatch(setCredentials(res));
        toast.success("Account created — welcome to Angadi!");
        navigate("/");
      } catch (err) {
        toast.error(err.message || "Registration failed");
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-4 py-12">
      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-marigold-600">Get started</p>
      <h1 className="mb-6 font-display text-3xl font-semibold text-ink-700">Create your account</h1>

      <form onSubmit={formik.handleSubmit} className="card space-y-4 p-6">
        <div>
          <label className="label">Full name</label>
          <input className="input" placeholder="Jane Doe" {...formik.getFieldProps("name")} />
          {formik.touched.name && formik.errors.name && (
            <p className="mt-1 text-xs text-red-500">{formik.errors.name}</p>
          )}
        </div>
        <div>
          <label className="label">Email</label>
          <input type="email" className="input" placeholder="you@example.com" {...formik.getFieldProps("email")} />
          {formik.touched.email && formik.errors.email && (
            <p className="mt-1 text-xs text-red-500">{formik.errors.email}</p>
          )}
        </div>
        <div>
          <label className="label">Password</label>
          <input type="password" className="input" placeholder="At least 6 characters" {...formik.getFieldProps("password")} />
          {formik.touched.password && formik.errors.password && (
            <p className="mt-1 text-xs text-red-500">{formik.errors.password}</p>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label">Phone (optional)</label>
            <input className="input" placeholder="98765 43210" {...formik.getFieldProps("phone")} />
          </div>
          <div>
            <label className="label">Account type</label>
            <select className="input" {...formik.getFieldProps("role")}>
              <option value="User">Shopper</option>
              <option value="Admin">Admin (demo)</option>
            </select>
          </div>
        </div>
        <div>
          <label className="label">Address (optional)</label>
          <input className="input" placeholder="123 MG Road, Bengaluru" {...formik.getFieldProps("address")} />
        </div>
        <button type="submit" disabled={submitting} className="btn-primary w-full">
          {submitting ? "Creating account…" : "Create account"}
        </button>
        <p className="text-center text-[11px] text-ink-300">
          "Admin (demo)" exists because the backend permits self-assigning a role for
          coursework/demo purposes — a real store would never expose this.
        </p>
      </form>

      <p className="mt-6 text-center text-sm text-ink-400">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-ink-700 hover:text-marigold-600">
          Log in
        </Link>
      </p>
    </div>
  );
}
