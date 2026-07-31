import { useEffect, useState } from "react";
import axiosSecure from "../../../api/axiosSecure"; // <-- শুধু এটা change
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const COLORS = ["#4F46E5", "#7C3AED", "#06B6D4", "#10B981", "#F59E0B"];

export default function AdminHome() {
  const [stats, setStats] = useState({
    users: 0,
    providers: 0,
    requests: 0,
    events: 0,
    complaints: 0,
  });

  useEffect(() => {
    axiosSecure
      .get(`${import.meta.env.VITE_API_URL}/admin/stats`)
      .then((r) => setStats(r.data))
      .catch((err) => console.error("Stats error:", err.message));
  }, []);

  const barData = [
    { name: "Residents", value: stats.users },
    { name: "Providers", value: stats.providers },
    { name: "Requests", value: stats.requests },
    { name: "Events", value: stats.events },
    { name: "Complaints", value: stats.complaints },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Admin Overview</h2>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        {barData.map((d, i) => (
          <div
            key={d.name}
            className="bg-white rounded-xl p-5 shadow text-center"
          >
            <p className="text-gray-500 text-xs mb-1">{d.name}</p>
            <p
              className="text-3xl font-bold"
              style={{ color: COLORS[i % COLORS.length] }}
            >
              {d.value}
            </p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow">
          <h3 className="font-semibold text-gray-900 mb-4">Platform Stats</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData}>
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {barData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl p-6 shadow">
          <h3 className="font-semibold text-gray-900 mb-4">Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={barData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
              >
                {barData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}