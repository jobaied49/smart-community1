import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { getAuth } from "firebase/auth";

export default function ManageNotices() {
  const [notices, setNotices] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [editId, setEditId] = useState(null);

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
      .get(`${import.meta.env.VITE_API_URL}/notices`, config)
      .then((r) => setNotices(r.data));
  };

  useEffect(() => {
    fetch();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, date: new Date() };
    const config = await getHeaders();

    if (editId) {
      await axios.put(
        `${import.meta.env.VITE_API_URL}/notices/${editId}`,
        payload,
        config
      );
      toast.success("Updated!");
    } else {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/notices`,
        payload,
        config
      );
      toast.success("Notice posted!");
    }

    setForm({ title: "", description: "" });
    setEditId(null);
    fetch();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Manage Notices</h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow rounded-xl p-6 mb-6 space-y-3"
      >
        <input
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Notice title"
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
        />

        <textarea
          required
          rows={3}
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
          placeholder="Description"
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
        />

        <div className="flex gap-3">
          <button
            type="submit"
            className="bg-primary text-white px-6 py-2 rounded-lg"
          >
            {editId ? "Update" : "Post Notice"}
          </button>

          {editId && (
            <button
              type="button"
              onClick={() => {
                setForm({ title: "", description: "" });
                setEditId(null);
              }}
              className="border px-6 py-2 rounded-lg text-gray-500"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-3">
        {notices.map((n) => (
          <div
            key={n._id}
            className="bg-white rounded-xl p-5 shadow flex justify-between items-start"
          >
            <div>
              <p className="font-semibold">{n.title}</p>
              <p className="text-sm text-gray-500 mt-1">
                {n.description}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setForm({
                    title: n.title,
                    description: n.description,
                  });
                  setEditId(n._id);
                }}
                className="text-sm bg-indigo-50 text-primary px-3 py-1 rounded-lg"
              >
                Edit
              </button>

              <button
                onClick={async () => {
                  const config = await getHeaders();
                  await axios.delete(
                    `${import.meta.env.VITE_API_URL}/notices/${n._id}`,
                    config
                  );
                  fetch();
                }}
                className="text-sm bg-red-50 text-red-500 px-3 py-1 rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}