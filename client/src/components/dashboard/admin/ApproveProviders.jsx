import { useEffect, useState } from "react";
import axiosSecure from "../../../api/axiosSecure";
import toast from "react-hot-toast";

export default function ApproveProviders() {
  const [providers, setProviders] = useState([]);
  const [filter, setFilter] = useState("all");

  const fetch = () =>
    axiosSecure
      .get(`${import.meta.env.VITE_API_URL}/users?role=provider`)
      .then((r) => setProviders(r.data));

  useEffect(() => {
    fetch();
  }, []);

  const updateStatus = async (email, status) => {
    await axiosSecure.patch(
      `${import.meta.env.VITE_API_URL}/users/status/${email}`,
      { status }
    );
    toast.success(`Provider ${status}!`);
    fetch();
  };

  const statusColor = {
    approved: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-600",
    pending: "bg-yellow-100 text-yellow-700",
    active: "bg-yellow-100 text-yellow-700",
  };

  const filtered = providers.filter((p) =>
    filter === "all" ? true : (p.status || "pending") === filter
  );

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900">
        Approve Providers
      </h2>

      <div className="flex gap-2 mb-6">
        {["all", "pending", "approved", "rejected"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition ${
              filter === f
                ? "bg-primary text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((p) => (
          <div
            key={p._id}
            className="bg-white rounded-xl p-5 shadow flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <img
                src={
                  p.photoURL ||
                  `https://ui-avatars.com/api/?name=${p.name}&background=4F46E5&color=fff`
                }
                className="w-10 h-10 rounded-full border"
                alt="avatar"
              />
              <div>
                <p className="font-semibold text-gray-900">{p.name}</p>
                <p className="text-sm text-gray-500">{p.email}</p>
                <span
                  className={`text-xs mt-1 inline-block px-3 py-0.5 rounded-full font-medium ${
                    statusColor[p.status] || statusColor.pending
                  }`}
                >
                  {p.status || "pending"}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              {p.status !== "approved" && (
                <button
                  onClick={() => updateStatus(p.email, "approved")}
                  className="text-sm bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
                >
                  ✅ Approve
                </button>
              )}

              {p.status !== "rejected" && (
                <button
                  onClick={() => updateStatus(p.email, "rejected")}
                  className="text-sm bg-red-50 text-red-500 px-4 py-2 rounded-lg hover:bg-red-100 transition"
                >
                  ❌ Reject
                </button>
              )}
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <p className="text-gray-400 text-center py-10">
            No providers found.
          </p>
        )}
      </div>
    </div>
  );
}