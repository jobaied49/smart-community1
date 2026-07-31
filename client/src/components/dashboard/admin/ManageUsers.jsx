import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { getAuth } from "firebase/auth";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const getHeaders = async () => {
    const token = await getAuth().currentUser?.getIdToken();
    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  };

  const fetch = async () => {
    const config = await getHeaders();
    axios
      .get(`${import.meta.env.VITE_API_URL}/users`, config)
      .then((r) => setUsers(r.data));
  };

  useEffect(() => {
    fetch();
  }, []);

  const changeRole = async (email, role) => {
    const config = await getHeaders();

    await axios.patch(
      `${import.meta.env.VITE_API_URL}/users/role/${email}`,
      { role },
      config
    );

    toast.success(`Role changed to ${role}`);
    fetch();
  };

  const toggleBlock = async (email, status) => {
    const config = await getHeaders();

    const newStatus = status === "blocked" ? "active" : "blocked";

    await axios.patch(
      `${import.meta.env.VITE_API_URL}/users/status/${email}`,
      { status: newStatus },
      config
    );

    toast.success(`User ${newStatus}`);
    fetch();
  };

  const deleteUser = async (email) => {
    if (!confirm("Delete this user?")) return;

    const config = await getHeaders();

    await axios.delete(
      `${import.meta.env.VITE_API_URL}/users/${email}`,
      config
    );

    toast.success("User deleted!");
    fetch();
  };

  const filtered = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
  );

  const roleColor = {
    admin: "bg-purple-100 text-purple-700",
    provider: "bg-blue-100 text-blue-700",
    resident: "bg-gray-100 text-gray-600",
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900">
        Manage Users
      </h2>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by name or email..."
        className="border rounded-lg px-4 py-2 mb-4 w-full max-w-sm text-gray-900 focus:ring-2 focus:ring-primary focus:outline-none"
      />

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 text-left">
            <tr>
              <th className="px-5 py-3">Name</th>
              <th className="px-5 py-3">Email</th>
              <th className="px-5 py-3">Role</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((u) => (
              <tr key={u._id} className="border-t hover:bg-gray-50">
                <td className="px-5 py-3 font-medium text-gray-900">
                  {u.name}
                </td>

                <td className="px-5 py-3 text-gray-500">
                  {u.email}
                </td>

                <td className="px-5 py-3">
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-medium capitalize ${roleColor[u.role]}`}
                  >
                    {u.role}
                  </span>
                </td>

                <td className="px-5 py-3">
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-medium ${
                      u.status === "blocked"
                        ? "bg-red-100 text-red-600"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    {u.status || "active"}
                  </span>
                </td>

                <td className="px-5 py-3">
                  <div className="flex gap-2 flex-wrap">
                    <button
                      onClick={() => changeRole(u.email, "admin")}
                      className="text-xs bg-purple-50 text-purple-600 px-3 py-1 rounded-lg hover:bg-purple-100"
                    >
                      Make Admin
                    </button>

                    <button
                      onClick={() => changeRole(u.email, "resident")}
                      className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-lg hover:bg-gray-200"
                    >
                      Make Resident
                    </button>

                    <button
                      onClick={() =>
                        toggleBlock(u.email, u.status)
                      }
                      className="text-xs bg-yellow-50 text-yellow-600 px-3 py-1 rounded-lg hover:bg-yellow-100"
                    >
                      {u.status === "blocked"
                        ? "Unblock"
                        : "Block"}
                    </button>

                    <button
                      onClick={() => deleteUser(u.email)}
                      className="text-xs bg-red-50 text-red-500 px-3 py-1 rounded-lg hover:bg-red-100"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <p className="text-gray-400 text-center py-10">
            No users found.
          </p>
        )}
      </div>
    </div>
  );
}