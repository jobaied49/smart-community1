import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const categoryColors = {
  water: "badge-info",
  electricity: "badge-warning",
  security: "badge-error",
  maintenance: "badge-secondary",
  general: "badge-ghost",
};

const categoryIcons = {
  water: "💧",
  electricity: "⚡",
  security: "🚨",
  maintenance: "🔧",
  general: "📢",
};

const Notices = () => {
  const { data: notices = [], isLoading } = useQuery({
    queryKey: ["notices"],
    queryFn: async () => {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/notices`);
      return res.data;
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-center mb-2">Community Notice Board</h1>
      <p className="text-center text-slate-500 mb-10">
        Stay updated with the latest announcements from your community
      </p>

      {notices.length === 0 ? (
        <div className="card bg-base-100 shadow p-10 text-center text-gray-400">
          No notices posted yet.
        </div>
      ) : (
        <div className="space-y-4">
          {notices.map((notice) => (
            <div key={notice._id} className="card bg-base-100 shadow-md p-6">
              <div className="flex justify-between items-start flex-wrap gap-2">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{categoryIcons[notice.category]}</span>
                  <div>
                    <h3 className="font-bold text-lg">{notice.title}</h3>
                    <p className="text-xs text-slate-400">
                      {new Date(notice.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <span className={`badge ${categoryColors[notice.category]}`}>
                  {notice.category}
                </span>
              </div>
              <p className="text-slate-600 mt-3">{notice.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notices;