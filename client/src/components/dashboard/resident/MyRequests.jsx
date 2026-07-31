import { useEffect, useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import axios from "axios";

const statusColor = { pending: "bg-yellow-100 text-yellow-700", accepted: "bg-green-100 text-green-700", completed: "bg-blue-100 text-blue-700", rejected: "bg-red-100 text-red-700" };

export default function MyRequests() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/requests?email=${user.email}`)
      .then((r) => setRequests(r.data));
  }, [user.email]);

  const handleCancel = async (id) => {
    await axios.delete(`${import.meta.env.VITE_API_URL}/requests/${id}`);
    setRequests((prev) => prev.filter((r) => r._id !== id));
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">My Requests</h2>
      <div className="space-y-3">
        {requests.map((r) => (
          <div key={r._id} className="bg-white rounded-xl p-5 shadow flex items-center justify-between">
            <div>
              <p className="font-medium">{r.serviceName || "Service"}</p>
              <span className={`text-xs px-3 py-1 rounded-full mt-1 inline-block ${statusColor[r.status]}`}>{r.status}</span>
            </div>
            {r.status === "pending" && (
              <button onClick={() => handleCancel(r._id)}
                className="text-sm text-red-500 border border-red-200 px-4 py-2 rounded-lg hover:bg-red-50">
                Cancel
              </button>
            )}
          </div>
        ))}
        {requests.length === 0 && <p className="text-gray-400 text-center py-10">No requests yet.</p>}
      </div>
    </div>
  );
}