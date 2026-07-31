import { useEffect, useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import axios from "axios";

export default function ResidentHome() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ requests: 0, complaints: 0 });
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/requests?email=${user.email}`)
      .then((r) => setStats((s) => ({ ...s, requests: r.data.length })));
    axios.get(`${import.meta.env.VITE_API_URL}/complaints?email=${user.email}`)
      .then((r) => setStats((s) => ({ ...s, complaints: r.data.length })));
    axios.get(`${import.meta.env.VITE_API_URL}/notices`)
      .then((r) => setNotices(r.data.slice(0, 3)));
  }, [user.email]);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Welcome, {user?.displayName} 👋</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
        <div className="bg-indigo-50 rounded-xl p-6">
          <p className="text-gray-500 text-sm">Total Requests</p>
          <p className="text-4xl font-bold text-primary">{stats.requests}</p>
        </div>
        <div className="bg-red-50 rounded-xl p-6">
          <p className="text-gray-500 text-sm">My Complaints</p>
          <p className="text-4xl font-bold text-red-500">{stats.complaints}</p>
        </div>
      </div>
      <h3 className="text-lg font-semibold mb-3">Latest Notices</h3>
      <div className="space-y-3">
        {notices.map((n) => (
          <div key={n._id} className="bg-white rounded-xl p-4 shadow">
            <p className="font-medium">{n.title}</p>
            <p className="text-gray-500 text-sm mt-1">{n.description}</p>
            <p className="text-xs text-gray-400 mt-2">{new Date(n.date).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}