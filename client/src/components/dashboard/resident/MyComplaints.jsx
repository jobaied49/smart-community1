import { useEffect, useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import axios from "axios";
import toast from "react-hot-toast";

export default function MyComplaints() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [desc, setDesc] = useState("");

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/complaints?email=${user.email}`)
      .then((r) => setComplaints(r.data));
  }, [user.email]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(`${import.meta.env.VITE_API_URL}/complaints`, {
      residentEmail: user.email, description: desc, status: "pending",
    });
    toast.success("Complaint submitted!");
    setDesc("");
    const r = await axios.get(`${import.meta.env.VITE_API_URL}/complaints?email=${user.email}`);
    setComplaints(r.data);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">My Complaints</h2>
      <form onSubmit={handleSubmit} className="bg-white shadow rounded-xl p-6 mb-6 space-y-3">
        <textarea rows={3} value={desc} onChange={(e) => setDesc(e.target.value)} required
          placeholder="Describe your complaint..." className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none" />
        <button type="submit" className="bg-primary text-white px-6 py-2 rounded-lg">Submit</button>
      </form>
      <div className="space-y-3">
        {complaints.map((c) => (
          <div key={c._id} className="bg-white rounded-xl p-5 shadow">
            <p className="text-gray-700">{c.description}</p>
            <span className={`text-xs mt-2 inline-block px-3 py-1 rounded-full ${c.status === "resolved" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>{c.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}