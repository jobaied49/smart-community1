import { useEffect, useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import axios from "axios";
import toast from "react-hot-toast";

const cats = ["Electrician","Plumber","Cleaner","Technician","Tutor","AC Repair"];
const empty = { serviceName: "", category: "Electrician", price: "", description: "" };

export default function ManageServices() {
  const { user } = useAuth();
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const fetch = () => axios.get(`${import.meta.env.VITE_API_URL}/services?provider=${user.email}`)
    .then((r) => setServices(r.data));

  useEffect(() => { fetch(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, providerEmail: user.email, price: Number(form.price) };
    if (editId) {
      await axios.put(`${import.meta.env.VITE_API_URL}/services/${editId}`, payload);
      toast.success("Service updated!");
    } else {
      await axios.post(`${import.meta.env.VITE_API_URL}/services`, payload);
      toast.success("Service added!");
    }
    setForm(empty);
    setEditId(null);
    fetch();
  };

  const handleDelete = async (id) => {
    await axios.delete(`${import.meta.env.VITE_API_URL}/services/${id}`);
    toast.success("Deleted!");
    fetch();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">{editId ? "Edit Service" : "Add Service"}</h2>
      <form onSubmit={handleSubmit} className="bg-white shadow rounded-xl p-6 mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <input required value={form.serviceName} onChange={(e) => setForm({ ...form, serviceName: e.target.value })}
          placeholder="Service Name" className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none" />
        <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="border rounded-lg px-4 py-2">
          {cats.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input required type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })}
          placeholder="Price (৳)" className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none" />
        <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Description" className="border rounded-lg px-4 py-2 col-span-2 focus:ring-2 focus:ring-primary focus:outline-none" />
        <div className="col-span-2 flex gap-3">
          <button type="submit" className="bg-primary text-white px-6 py-2 rounded-lg">
            {editId ? "Update" : "Add Service"}
          </button>
          {editId && <button type="button" onClick={() => { setForm(empty); setEditId(null); }}
            className="border px-6 py-2 rounded-lg text-gray-500">Cancel</button>}
        </div>
      </form>

      <h3 className="text-lg font-semibold mb-3">My Services</h3>
      <div className="space-y-3">
        {services.map((s) => (
          <div key={s._id} className="bg-white rounded-xl p-5 shadow flex justify-between items-center">
            <div>
              <p className="font-semibold">{s.serviceName}</p>
              <p className="text-sm text-gray-500">{s.category} · ৳{s.price}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => { setForm({ serviceName: s.serviceName, category: s.category, price: s.price, description: s.description }); setEditId(s._id); }}
                className="text-sm bg-indigo-50 text-primary px-4 py-2 rounded-lg hover:bg-indigo-100">Edit</button>
              <button onClick={() => handleDelete(s._id)} className="text-sm bg-red-50 text-red-500 px-4 py-2 rounded-lg hover:bg-red-100">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}