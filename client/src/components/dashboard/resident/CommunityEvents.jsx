import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function CommunityEvents() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/events`).then((r) => setEvents(r.data));
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Community Events</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {events.map((ev) => (
          <div key={ev._id} className="bg-white rounded-xl shadow p-6 border-l-4 border-primary">
            <h3 className="font-bold text-gray-900 text-lg mb-1">{ev.title}</h3>
            <div className="text-sm text-gray-500 space-y-1 mt-2">
              <p>📅 {new Date(ev.date).toLocaleDateString("en-BD", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
              <p>📍 {ev.location}</p>
            </div>
            <button
              onClick={() => toast.success("You joined the event!")}
              className="mt-4 w-full bg-primary text-white py-2 rounded-lg text-sm hover:bg-secondary transition">
              Join Event
            </button>
          </div>
        ))}
        {events.length === 0 && (
          <p className="text-gray-400 col-span-2 text-center py-10">No upcoming events.</p>
        )}
      </div>
    </div>
  );
}