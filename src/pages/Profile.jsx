import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { getMyProfile, updateMyProfile, deleteMyProfile } from "../api/userAPI";
import { updateStoredUser, logout } from "../app/authSlice";
import Loader from "../components/Loader";
import useAuth from "../hooks/useAuth";

const schema = Yup.object({
  name: Yup.string().trim().required("Name is required"),
  phone: Yup.string(),
  address: Yup.string(),
  password: Yup.string().min(6, "At least 6 characters"),
});

export default function Profile() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const { user } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { name: "", phone: "", address: "", password: "" },
    validationSchema: schema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      setSaving(true);
      try {
        const payload = { name: values.name, phone: values.phone, address: values.address };
        if (values.password) payload.password = values.password;
        const res = await updateMyProfile(payload);
        dispatch(updateStoredUser(res.data));
        formik.setFieldValue("password", "");
        toast.success("Profile updated");
      } catch (err) {
        toast.error(err.message || "Could not update profile");
      } finally {
        setSaving(false);
      }
    },
  });

  useEffect(() => {
    getMyProfile()
      .then((res) => {
        formik.setValues({
          name: res.data.name || "",
          phone: res.data.phone || "",
          address: res.data.address || "",
          password: "",
        });
      })
      .catch(() => toast.error("Could not load profile"))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = async () => {
    try {
      await deleteMyProfile();
      dispatch(logout());
      toast.success("Account deleted");
      navigate("/");
    } catch (err) {
      toast.error(err.message || "Could not delete account");
    }
  };

  if (loading) return <Loader label="Loading profile" />;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <h1 className="mb-1 font-display text-2xl font-semibold text-ink-700">Profile settings</h1>
      <p className="mb-6 text-sm text-ink-400">
        {user?.email} · <span className="font-medium text-ink-600">{user?.role}</span>
      </p>

      <form onSubmit={formik.handleSubmit} className="card space-y-4 p-6">
        <div>
          <label className="label">Full name</label>
          <input className="input" {...formik.getFieldProps("name")} />
          {formik.touched.name && formik.errors.name && (
            <p className="mt-1 text-xs text-red-500">{formik.errors.name}</p>
          )}
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Phone</label>
            <input className="input" {...formik.getFieldProps("phone")} />
          </div>
          <div>
            <label className="label">New password</label>
            <input type="password" className="input" placeholder="Leave blank to keep current" {...formik.getFieldProps("password")} />
            {formik.touched.password && formik.errors.password && (
              <p className="mt-1 text-xs text-red-500">{formik.errors.password}</p>
            )}
          </div>
        </div>
        <div>
          <label className="label">Address</label>
          <textarea rows={2} className="input" {...formik.getFieldProps("address")} />
        </div>
        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? "Saving…" : "Save changes"}
        </button>
      </form>

      <div className="card mt-6 border-red-100 p-6">
        <h2 className="font-display text-lg text-ink-700">Delete account</h2>
        <p className="mt-1 text-sm text-ink-400">
          This permanently deletes your account. This cannot be undone.
        </p>
        {confirmDelete ? (
          <div className="mt-4 flex gap-3">
            <button onClick={handleDelete} className="btn bg-red-500 text-white hover:bg-red-600">
              Yes, delete my account
            </button>
            <button onClick={() => setConfirmDelete(false)} className="btn-ghost">
              Cancel
            </button>
          </div>
        ) : (
          <button onClick={() => setConfirmDelete(true)} className="btn-outline mt-4 !text-red-500 hover:!border-red-400">
            Delete my account
          </button>
        )}
      </div>
    </div>
  );
}
