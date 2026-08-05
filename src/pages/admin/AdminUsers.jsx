import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FiTrash2 } from "react-icons/fi";
import { getAllUsers, deleteUserById, updateUserRole } from "../../api/userAPI";
import Loader from "../../components/Loader";
import { formatDate } from "../../utils/format";
import useAuth from "../../hooks/useAuth";

const ROLES = ["User", "Admin", "Guest"];

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const { user: currentUser } = useAuth();

  const load = () => {
    setLoading(true);
    getAllUsers()
      .then((res) => setUsers(res.data))
      .catch(() => toast.error("Could not load users"))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleRoleChange = async (id, role) => {
    setBusyId(id);
    try {
      await updateUserRole(id, role);
      toast.success("Role updated");
      load();
    } catch (err) {
      toast.error(err.message || "Could not update role");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete user "${name}"? This cannot be undone.`)) return;
    setBusyId(id);
    try {
      await deleteUserById(id);
      toast.success("User deleted");
      load();
    } catch (err) {
      toast.error(err.message || "Could not delete user");
    } finally {
      setBusyId(null);
    }
  };

  if (loading) return <Loader label="Loading users" />;

  return (
    <div>
      <h1 className="mb-1 font-display text-2xl font-semibold text-ink-700">Users</h1>
      <p className="mb-6 text-sm text-ink-400">Manage roles and remove accounts.</p>

      <div className="card overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-sand-300">
            <tr className="text-xs uppercase tracking-wide text-ink-400">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Joined</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-50">
            {users.map((u) => (
              <tr key={u._id}>
                <td className="px-4 py-3 font-medium text-ink-700">
                  {u.name} {u._id === currentUser?._id && <span className="text-xs text-ink-300">(you)</span>}
                </td>
                <td className="px-4 py-3 text-ink-500">{u.email}</td>
                <td className="px-4 py-3 text-ink-500">{formatDate(u.createdAt)}</td>
                <td className="px-4 py-3">
                  <select
                    value={u.role}
                    disabled={busyId === u._id}
                    onChange={(e) => handleRoleChange(u._id, e.target.value)}
                    className="input !w-auto !py-1.5 text-xs"
                  >
                    {ROLES.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => handleDelete(u._id, u.name)}
                    disabled={busyId === u._id || u._id === currentUser?._id}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-red-50 text-red-500 hover:bg-red-100 disabled:opacity-40 ml-auto"
                  >
                    <FiTrash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
