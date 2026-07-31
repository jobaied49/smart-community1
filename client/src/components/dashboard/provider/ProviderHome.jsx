import { useEffect, useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import axios from "axios";

export default function ProviderHome() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ services: 0, pending: 0, completed: 0 });

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/services?provider=${user.email}`)
      .then((r) => setStats((s) => ({ ...s, services: r.data.length })));
    axios.get(`${import.meta.env.VITE_API_URL}/requests?provider=${user.email}&status=pending`)
      .then((r) => setStats((s) => ({ ...s, pending: r.data.length })));
    axios.get(`${import.meta.env.VITE_API_URL}/requests?provider=${user.email}&status=completed`)
      .then((r) => setStats((s) => ({ ...s, completed: r.data.length })));
  }, [user.email]);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Provider Dashboard</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-indigo-50 rounded-xl p-6"><p className="text-gray-500 text-sm">My Services</p><p className="text-4xl font-bold text-primary">{stats.services}</p></div>
        <div className="bg-yellow-50 rounded-xl p-6"><p className="text-gray-500 text-sm">Pending</p><p className="text-4xl font-bold text-yellow-500">{stats.pending}</p></div>
        <div className="bg-green-50 rounded-xl p-6"><p className="text-gray-500 text-sm">Completed</p><p className="text-4xl font-bold text-green-500">{stats.completed}</p></div>
      </div>
    </div>
  );
}