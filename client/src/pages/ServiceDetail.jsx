import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../contexts/AuthContext";
import toast from "react-hot-toast";

export default function ServiceDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/services/${id}`).then((r) => setService(r.data));
    axios.get(`${import.meta.env.VITE_API_URL}/reviews/${id}`).then((r) => setReviews(r.data));
  }, [id]);

  const handleRequest = async () => {
    if (!user) return navigate("/login");
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/requests`, {
        residentEmail: user.email,
        serviceId: id,
      });
      toast.success("Service requested!");
    } catch {
      toast.error("Already requested or error occurred.");
    }
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!user) return navigate("/login");
    await axios.post(`${import.meta.env.VITE_API_URL}/reviews`, {
      serviceId: id,
      residentEmail: user.email,
      rating,
      comment,
    });
    toast.success("Review submitted!");
    setComment("");
    const r = await axios.get(`${import.meta.env.VITE_API_URL}/reviews/${id}`);
    setReviews(r.data);
  };

  if (!service) return <div className="text-center py-20">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="flex items-center justify-between mb-2">
          <span className="bg-indigo-100 text-primary text-xs px-3 py-1 rounded-full">{service.category}</span>
          {service.isBooked && (
            <span className="bg-amber-100 text-amber-700 text-xs font-medium px-3 py-1 rounded-full">
              Currently booked
            </span>
          )}
        </div>
        <h1 className="text-3xl font-bold mt-3 mb-2 text-gray-900">{service.serviceName}</h1>
        <p className="text-gray-600 mb-4">{service.description}</p>
        <p className="text-2xl font-bold text-primary mb-6">৳{service.price}</p>
        <button onClick={handleRequest} className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-secondary transition">
          Request This Service
        </button>
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">Reviews</h2>
        {reviews.map((r) => (
          <div key={r._id} className="bg-gray-50 rounded-xl p-4 mb-3">
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-gray-900">{r.residentEmail}</span>
              <span className="text-yellow-500">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
            </div>
            <p className="text-gray-600 text-sm">{r.comment}</p>
          </div>
        ))}
        {user && (
          <form onSubmit={handleReview} className="bg-white shadow rounded-xl p-6 mt-4 space-y-3">
            <h3 className="font-semibold text-gray-900">Leave a Review</h3>
            <select value={rating} onChange={(e) => setRating(Number(e.target.value))}
              className="border rounded-lg px-4 py-2 w-full text-gray-900">
              {[5,4,3,2,1].map((n) => <option key={n} value={n}>{n} Star{n > 1 ? 's' : ''}</option>)}
            </select>
            <textarea rows={3} value={comment} onChange={(e) => setComment(e.target.value)}
              placeholder="Your review..." className="w-full border rounded-lg px-4 py-2 text-gray-900 focus:ring-2 focus:ring-primary focus:outline-none" />
            <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg">Submit Review</button>
          </form>
        )}
      </div>
    </div>
  );
}