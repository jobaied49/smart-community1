import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import useAuth from "../hooks/useAuth";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Events = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { data: events = [], isLoading } = useQuery({
    queryKey: ["events"],
    queryFn: async () => (await axios.get(`${import.meta.env.VITE_API_URL}/events`)).data,
  });

  const joinMutation = useMutation({
    mutationFn: (id) => axiosSecure.patch(`/events/${id}/join`),
    onSuccess: () => {
      toast.success("You joined the event!");
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });

  const leaveMutation = useMutation({
    mutationFn: (id) => axiosSecure.patch(`/events/${id}/leave`),
    onSuccess: () => {
      toast.success("You left the event");
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });

  const handleJoinToggle = (event) => {
    if (!user) return navigate("/login");
    const isJoined = event.attendees.includes(user.email);
    if (isJoined) leaveMutation.mutate(event._id);
    else joinMutation.mutate(event._id);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-center mb-2">Upcoming Community Events</h1>
      <p className="text-center text-slate-500 mb-10">Join events happening near you</p>

      {events.length === 0 ? (
        <div className="card bg-base-100 shadow p-10 text-center text-gray-400">
          No upcoming events.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {events.map((event) => {
            const isJoined = user && event.attendees.includes(user.email);
            return (
              <div key={event._id} className="card bg-base-100 shadow-xl p-6">
                <h3 className="font-bold text-xl mb-1">{event.title}</h3>
                <p className="text-sm text-slate-500 mb-3">
                  📅 {new Date(event.date).toLocaleDateString()} • 📍 {event.location}
                </p>
                <p className="text-slate-600 mb-4">{event.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">
                    {event.attendees.length} joined
                  </span>
                  <button
                    onClick={() => handleJoinToggle(event)}
                    className={`btn btn-sm ${isJoined ? "btn-outline btn-error" : "btn-primary"}`}
                  >
                    {isJoined ? "Leave" : "Join Event"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Events;