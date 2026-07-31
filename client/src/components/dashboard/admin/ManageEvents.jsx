import { useEffect, useState } from "react";
import axiosSecure from "../../../api/axiosSecure";
import toast from "react-hot-toast";

export default function ManageEvents() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({ title: "", date: "", location: "" });
  const [editId, setEditId] = useState(null);

  const fetch = () =>
    axiosSecure
      .get(`${import.meta.env.VITE_API_URL}/events`)
      .then((r) => setEvents(r.data));

  useEffect(() => {
    fetch();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axiosSecure.put(
        `${import.meta.env.VITE_API_URL}/events/${editId}`,
        form
      );
      toast.success("Updated!");
    } else {
      await axiosSecure.post(
        `${import.meta.env.VITE_API_URL}/events`,
        form
      );
      toast.success("Event created!");
    }

    setForm({ title: "", date: "", location: "" });
    setEditId(null);
    fetch();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Manage Events</h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow rounded-xl p-6 mb-6 grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <input
          required
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
          placeholder="Event Title"
          className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
        />

        <input
          required
          type="date"
          value={form.date}
          onChange={(e) =>
            setForm({ ...form, date: e.target.value })
          }
          className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
        />

        <input
          required
          value={form.location}
          onChange={(e) =>
            setForm({ ...form, location: e.target.value })
          }
          placeholder="Location"
          className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
        />

        <div className="md:col-span-3 flex gap-3">
          <button
            type="submit"
            className="bg-primary text-white px-6 py-2 rounded-lg"
          >
            {editId ? "Update" : "Create Event"}
          </button>

          {editId && (
            <button
              type="button"
              onClick={() => {
                setForm({ title: "", date: "", location: "" });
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
        {events.map((ev) => (
          <div
            key={ev._id}
            className="bg-white rounded-xl p-5 shadow flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">{ev.title}</p>
              <p className="text-sm text-gray-500">
                {ev.location} · {new Date(ev.date).toLocaleDateString()}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setForm({
                    title: ev.title,
                    date: ev.date?.split("T")[0],
                    location: ev.location,
                  });
                  setEditId(ev._id);
                }}
                className="text-sm bg-indigo-50 text-primary px-3 py-1 rounded-lg"
              >
                Edit
              </button>

              <button
                onClick={async () => {
                  await axiosSecure.delete(
                    `${import.meta.env.VITE_API_URL}/events/${ev._id}`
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