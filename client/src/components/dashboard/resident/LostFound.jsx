import { useEffect, useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import axios from "axios";
import toast from "react-hot-toast";

export default function LostFound() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", type: "lost" });
  const [submitting, setSubmitting] = useState(false);
  const [refresh, setRefresh] = useState(0);

  // refresh state বদলালে data আবার fetch হবে
  useEffect(() => {
    let cancelled = false;
    axios
      .get(`${import.meta.env.VITE_API_URL}/lostfound`)
      .then((r) => {
        if (!cancelled) setPosts(r.data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [refresh]);

  const refetch = () => setRefresh((prev) => prev + 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/lostfound`, {
        ...form,
        email: user.email,
        name: user.displayName,
        status: "open",
      });
      toast.success("Post submitted!");
      setForm({ title: "", description: "", type: "lost" });
      refetch();
    } catch {
      toast.error("Failed to post. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleFoundIt = async (post) => {
    try {
      await axios.patch(
        `${import.meta.env.VITE_API_URL}/lostfound/${post._id}`,
        {
          status: "resolved",
          foundByEmail: user.email,
          foundByName: user.displayName,
        }
      );
      toast.success("Thank you! Marked as resolved.");
      refetch();
    } catch {
      toast.error("Failed to update. Try again.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/lostfound/${id}`);
      toast.success("Post deleted!");
      refetch();
    } catch {
      toast.error("Failed to delete.");
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Lost & Found</h2>

      {/* Post Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow rounded-xl p-6 mb-8 space-y-3"
      >
        <h3 className="font-semibold text-gray-900 mb-1">Post an Item</h3>
        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
          className="border rounded-lg px-4 py-2 w-full text-gray-900 focus:ring-2 focus:ring-primary focus:outline-none"
        >
          <option value="lost">🔴 Lost</option>
          <option value="found">🔵 Found</option>
        </select>
        <input
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Item title (e.g. Black wallet)"
          className="w-full border rounded-lg px-4 py-2 text-gray-900 focus:ring-2 focus:ring-primary focus:outline-none"
        />
        <textarea
          required
          rows={2}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Where did you lose/find it? Any details..."
          className="w-full border rounded-lg px-4 py-2 text-gray-900 focus:ring-2 focus:ring-primary focus:outline-none"
        />
        <button
          type="submit"
          disabled={submitting}
          className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-secondary transition disabled:opacity-60"
        >
          {submitting ? "Posting..." : "Post"}
        </button>
      </form>

      {/* Posts List */}
      <h3 className="text-lg font-semibold text-gray-900 mb-3">
        Community Posts ({posts.length})
      </h3>
      <div className="space-y-4">
        {posts.map((p) => (
          <div
            key={p._id}
            className={`bg-white rounded-xl p-5 shadow border-l-4 ${
              p.status === "resolved"
                ? "border-green-400"
                : p.type === "lost"
                ? "border-red-400"
                : "border-blue-400"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex gap-2 mb-2 flex-wrap">
                  <span
                    className={`text-xs px-3 py-1 rounded-full font-medium ${
                      p.type === "lost"
                        ? "bg-red-100 text-red-600"
                        : "bg-blue-100 text-blue-600"
                    }`}
                  >
                    {p.type === "lost" ? "🔴 Lost" : "🔵 Found"}
                  </span>
                  {p.status === "resolved" && (
                    <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-700 font-medium">
                      ✅ Resolved
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-gray-900 text-lg">{p.title}</h3>
                <p className="text-gray-500 text-sm mt-1">{p.description}</p>

                <div className="mt-2 text-xs text-gray-400 space-y-0.5">
                  <p>
                    Posted by:{" "}
                    <span className="text-gray-600 font-medium">
                      {p.name || p.email}
                    </span>
                  </p>
                  {p.status === "resolved" && p.foundByName && (
                    <p className="text-green-600 font-medium">
                      Found by: {p.foundByName}
                    </p>
                  )}
                  <p>
                    {new Date(p.createdAt).toLocaleDateString("en-BD", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2 shrink-0">
                {p.type === "lost" &&
                  p.email !== user.email &&
                  p.status !== "resolved" && (
                    <button
                      onClick={() => handleFoundIt(p)}
                      className="text-sm bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition font-medium"
                    >
                      🙋 I Found It!
                    </button>
                  )}

                {p.email === user.email && p.status !== "resolved" && (
                  <button
                    onClick={() => handleDelete(p._id)}
                    className="text-sm bg-red-50 text-red-500 px-4 py-2 rounded-lg hover:bg-red-100 transition"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {posts.length === 0 && (
          <p className="text-gray-400 text-center py-10">
            No posts yet. Be the first to post!
          </p>
        )}
      </div>
    </div>
  );
}