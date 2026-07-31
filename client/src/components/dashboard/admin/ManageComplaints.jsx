import { useEffect, useState } from "react";
import axiosSecure from "../../../api/axiosSecure";
import toast from "react-hot-toast";

export default function ManageComplaints() {
  const [complaints, setComplaints] = useState([]);

  const fetch = () =>
    axiosSecure
      .get(`${import.meta.env.VITE_API_URL}/complaints`)
      .then((r) => setComplaints(r.data));

  useEffect(() => {
    fetch();
  }, []);

  const resolve = async (id) => {
    await axiosSecure.patch(
      `${import.meta.env.VITE_API_URL}/complaints/${id}`,
      { status: "resolved" }
    );
    toast.success("Marked as resolved!");
    fetch();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Manage Complaints</h2>
      <div className="space-y-3">
        {complaints.map((c) => (
          <div
            key={c._id}
            className="bg-white rounded-xl p-5 shadow flex justify-between items-start"
          >
            <div>
              <p className="text-sm font-medium text-gray-500">
                {c.residentEmail}
              </p>
              <p className="mt-1">{c.description}</p>
              <span
                className={`text-xs mt-2 inline-block px-3 py-1 rounded-full ${
                  c.status === "resolved"
                    ? "bg-green-100 text-green-600"
                    : "bg-yellow-100 text-yellow-600"
                }`}
              >
                {c.status}
              </span>
            </div>

            {c.status !== "resolved" && (
              <button
                onClick={() => resolve(c._id)}
                className="text-sm bg-green-50 text-green-600 px-4 py-2 rounded-lg hover:bg-green-100"
              >
                Resolve
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}