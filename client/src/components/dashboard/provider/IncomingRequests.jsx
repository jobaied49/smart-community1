import { useEffect, useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import axios from "axios";
import toast from "react-hot-toast";

export default function IncomingRequests() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);

  const fetch = () => axios.get(`${import.meta.env.VITE_API_URL}/requests?provider=${user.email}`)
    .then((r) => setRequests(r.data));

  useEffect(() => { fetch(); }, []);

  const update = async (id, status) => {
    await axios.patch(`${import.meta.env.VITE_API_URL}/requests/${id}`, { status });
    toast.success(`Marked as ${status}`);
    fetch();
  };

  const statusColor = { pending: "bg-yellow-100 text-yellow-700", accepted: "bg-green-100 text-green-700", completed: "bg-blue-100 text-blue-700", rejected: "bg-red-100 text-red-700" };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Incoming Requests</h2>
      <div className="space-y-4">
        {requests.map((r) => (
          <div key={r._id} className="bg-white rounded-xl p-5 shadow">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium">{r.residentEmail}</p>
                <p className="text-sm text-gray-500 mt-1">{r.serviceName}</p>
                <span className={`text-xs mt-2 inline-block px-3 py-1 rounded-full ${statusColor[r.status]}`}>{r.status}</span>
              </div>
              <div className="flex flex-col gap-2">
                {r.status === "pending" && (
                  <>
                    <button onClick={() => update(r._id, "accepted")} className="text-sm bg-green-50 text-green-600 px-4 py-2 rounded-lg hover:bg-green-100">Accept</button>
                    <button onClick={() => update(r._id, "rejected")} className="text-sm bg-red-50 text-red-500 px-4 py-2 rounded-lg hover:bg-red-100">Reject</button>
                  </>
                )}
                {r.status === "accepted" && (
                  <button onClick={() => update(r._id, "completed")} className="text-sm bg-blue-50 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-100">Mark Complete</button>
                )}
              </div>
            </div>
          </div>
        ))}
        {requests.length === 0 && <p className="text-gray-400 text-center py-10">No incoming requests.</p>}
      </div>
    </div>
  );
}