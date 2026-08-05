import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { loginUser } from "../api/authAPI";
import { setCredentials } from "../app/authSlice";

const schema = Yup.object({
  email: Yup.string().email("Enter a valid email").required("Email is required"),
  password: Yup.string().required("Password is required"),
});

export default function Login() {
  const [submitting, setSubmitting] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: schema,
    onSubmit: async (values) => {
      setSubmitting(true);
      try {
        const res = await loginUser(values);
        dispatch(setCredentials(res));
        toast.success(`Welcome back, ${res.data.name}!`);
        navigate(from, { replace: true });
      } catch (err) {
        toast.error(err.message || "Login failed");
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-4 py-12">
      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-marigold-600">Welcome back</p>
      <h1 className="mb-6 font-display text-3xl font-semibold text-ink-700">Log in to Angadi</h1>

      <form onSubmit={formik.handleSubmit} className="card space-y-4 p-6">
        <div>
          <label className="label">Email</label>
          <input
            type="email"
            name="email"
            className="input"
            placeholder="you@example.com"
            {...formik.getFieldProps("email")}
          />
          {formik.touched.email && formik.errors.email && (
            <p className="mt-1 text-xs text-red-500">{formik.errors.email}</p>
          )}
        </div>
        <div>
          <label className="label">Password</label>
          <input
            type="password"
            name="password"
            className="input"
            placeholder="••••••••"
            {...formik.getFieldProps("password")}
          />
          {formik.touched.password && formik.errors.password && (
            <p className="mt-1 text-xs text-red-500">{formik.errors.password}</p>
          )}
        </div>
        <button type="submit" disabled={submitting} className="btn-primary w-full">
          {submitting ? "Logging in…" : "Log in"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-400">
        New to Angadi?{" "}
        <Link to="/register" className="font-semibold text-ink-700 hover:text-marigold-600">
          Create an account
        </Link>
      </p>
    </div>
  );
}
