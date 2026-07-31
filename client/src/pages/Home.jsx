import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&auto=format&fit=crop",
    title: "Your Community, Connected",
    subtitle: "Find trusted local services — electricians, plumbers, tutors and more.",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1600&auto=format&fit=crop",
    title: "Trusted Service Providers",
    subtitle: "Verified professionals ready to help you anytime, anywhere.",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1600&auto=format&fit=crop",
    title: "Safe & Reliable Community",
    subtitle: "Read reviews, compare providers and book with confidence.",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1600&auto=format&fit=crop",
    title: "We Handle Everything",
    subtitle: "From home repairs to tutoring — one platform for all your needs.",
  },
];

const categories = [
  { name: "Electrician", icon: "⚡" },
  { name: "Plumber", icon: "🔧" },
  { name: "Cleaner", icon: "🧹" },
  { name: "Technician", icon: "💻" },
  { name: "Tutor", icon: "📚" },
  { name: "AC Repair", icon: "❄️" },
];

export default function Home() {
  const [current, setCurrent] = useState(0);

  // Auto slide every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index) => setCurrent(index);
  const prev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const next = () => setCurrent((prev) => (prev + 1) % slides.length);

  return (
    <div>
      {/* ── Image Slider ── */}
      <div className="relative w-full h-[520px] overflow-hidden">
        {/* Slides */}
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {/* Background Image */}
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/50" />

            {/* Text Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4 z-10">
              <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
                {slide.title}
              </h1>
              <p className="text-lg md:text-xl mb-8 text-gray-200 max-w-2xl drop-shadow">
                {slide.subtitle}
              </p>
              <Link
                to="/services"
                className="bg-white text-primary font-semibold px-8 py-3 rounded-full hover:bg-indigo-50 transition shadow-lg"
              >
                Browse Services
              </Link>
            </div>
          </div>
        ))}

        {/* Left Arrow */}
        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white rounded-full w-11 h-11 flex items-center justify-center text-xl transition backdrop-blur-sm"
        >
          ‹
        </button>

        {/* Right Arrow */}
        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white rounded-full w-11 h-11 flex items-center justify-center text-xl transition backdrop-blur-sm"
        >
          ›
        </button>

        {/* Dots */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              className={`rounded-full transition-all ${
                index === current
                  ? "bg-white w-6 h-2.5"
                  : "bg-white/50 w-2.5 h-2.5"
              }`}
            />
          ))}
        </div>
      </div>

      {/* ── Categories ── */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-2 text-gray-900">
          Popular Categories
        </h2>
        <p className="text-center text-gray-500 mb-10">
          Browse services by category and find the right professional
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/services?category=${cat.name}`}
              className="bg-indigo-50 hover:bg-primary hover:text-white transition rounded-xl p-4 text-center shadow-sm group"
            >
              <div className="text-3xl mb-2">{cat.icon}</div>
              <p className="font-medium text-gray-700 group-hover:text-white text-sm">
                {cat.name}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="bg-gray-50 py-16 px-4">
        <h2 className="text-3xl font-bold text-center mb-2 text-gray-900">
          How It Works
        </h2>
        <p className="text-center text-gray-500 mb-10">
          Get your service done in 4 simple steps
        </p>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          {[
            { step: "1", icon: "📝", title: "Register", desc: "Create your free account in minutes" },
            { step: "2", icon: "🔍", title: "Find Service", desc: "Search & filter trusted providers" },
            { step: "3", icon: "📲", title: "Request", desc: "Send a service request instantly" },
            { step: "4", icon: "⭐", title: "Review", desc: "Rate and review the provider" },
          ].map((s) => (
            <div key={s.step} className="bg-white rounded-xl p-6 shadow hover:shadow-md transition">
              <div className="text-3xl mb-3">{s.icon}</div>
              <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold mx-auto mb-3">
                {s.step}
              </div>
              <h3 className="font-semibold text-lg text-gray-900">{s.title}</h3>
              <p className="text-gray-500 text-sm mt-1">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-primary py-14 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
          {[
            { number: "500+", label: "Residents" },
            { number: "100+", label: "Providers" },
            { number: "1000+", label: "Services Done" },
            { number: "4.8★", label: "Average Rating" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-4xl font-bold">{stat.number}</p>
              <p className="text-indigo-200 mt-1 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 px-4 text-center bg-white">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">
          Ready to get started?
        </h2>
        <p className="text-gray-500 mb-8 max-w-xl mx-auto">
          Join thousands of residents who trust CiviNest for their community service needs.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            to="/register"
            className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-secondary transition shadow"
          >
            Get Started Free
          </Link>
          <Link
            to="/services"
            className="border border-primary text-primary px-8 py-3 rounded-full font-semibold hover:bg-indigo-50 transition"
          >
            Browse Services
          </Link>
        </div>
      </section>
    </div>
  );
}