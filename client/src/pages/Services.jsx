import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";

const categories = ["All","Electrician","Plumber","Cleaner","Technician","Tutor","AC Repair"];

export default function Services() {
  const [services, setServices] = useState([]);
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(searchParams.get("category") || "All");

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/services`)
      .then((res) => setServices(res.data));
  }, []);

  const filtered = services.filter((s) => {
    const searchText = search.toLowerCase();

    const matchSearch =
      s.serviceName?.toLowerCase().includes(searchText) ||
      s.category?.toLowerCase().includes(searchText);

    const matchCategory =
      category === "All" || s.category === category;

    if (searchText) {
      return matchSearch;
    }

    return matchCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 text-gray-900">
        Browse Services
      </h1>

      <div className="flex flex-wrap gap-3 mb-6 items-center">

        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            if (e.target.value) {
              setCategory("All");
            }
          }}
          placeholder="Search services..."
          className="border rounded-lg px-4 py-2 flex-1 min-w-[200px] text-gray-900 focus:ring-2 focus:ring-primary focus:outline-none"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border rounded-lg px-4 py-2 text-gray-900 focus:ring-2 focus:ring-primary focus:outline-none"
        >
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

      </div>


      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">

        {filtered.map((s) => (
          <div
            key={s._id}
            className="bg-white rounded-xl shadow p-5 hover:shadow-md transition relative"
          >

            {s.isBooked && (
              <span className="absolute top-3 right-3 bg-amber-100 text-amber-700 text-xs font-medium px-3 py-1 rounded-full">
                Currently booked
              </span>
            )}

            <span className="bg-indigo-100 text-primary text-xs font-medium px-3 py-1 rounded-full">
              {s.category}
            </span>

            <h3 className="font-semibold text-lg mt-3 mb-1 text-gray-900">
              {s.serviceName}
            </h3>

            <p className="text-gray-500 text-sm mb-3 line-clamp-2">
              {s.description}
            </p>

            <p className="text-primary font-bold text-lg">
              ৳{s.price}
            </p>

            <Link
              to={`/services/${s._id}`}
              className="mt-3 block text-center bg-primary text-white py-2 rounded-lg text-sm hover:bg-secondary transition"
            >
              View Details
            </Link>

          </div>
        ))}


        {filtered.length === 0 && (
          <p className="text-gray-400 col-span-4 text-center py-10">
            No services found.
          </p>
        )}

      </div>

    </div>
  );
}