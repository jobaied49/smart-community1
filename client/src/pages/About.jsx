import { useState } from "react";
import { Link } from "react-router-dom";

const stats = [
  { number: "500+", label: "Happy Residents", icon: "😊" },
  { number: "100+", label: "Verified Providers", icon: "✅" },
  { number: "1000+", label: "Services Completed", icon: "🛠️" },
  { number: "4.8★", label: "Average Rating", icon: "⭐" },
];

const team = [
  {
    name: "Rashed Islam",
    role: "Founder & CEO",
    avatar: "RI",
    color: "bg-purple-500",
    quote: "Building communities, one service at a time.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop",
  },
  {
    name: "Sumaiya Khan",
    role: "Head of Operations",
    avatar: "SK",
    color: "bg-indigo-500",
    quote: "Making sure every resident gets the best experience.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop",
  },
  {
    name: "Mahir Ahmed",
    role: "Lead Developer",
    avatar: "MA",
    color: "bg-blue-500",
    quote: "Technology that connects people.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop",
  },
  {
    name: "Sameer Ali",
    role: "Community Manager",
    avatar: "SA",
    color: "bg-teal-500",
    quote: "A happy community is a thriving community.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format&fit=crop",
  },
];

const timeline = [
  {
    year: "2023",
    title: "The Idea",
    desc: "CiviNest was born out of frustration — finding a reliable electrician or plumber in your community shouldn't be this hard.",
    icon: "💡",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&auto=format&fit=crop",
  },
  {
    year: "2024 Q1",
    title: "Building the Platform",
    desc: "Our team started building the platform with a focus on simplicity, trust, and community-first design.",
    icon: "🏗️",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&auto=format&fit=crop",
  },
  {
    year: "2024 Q3",
    title: "First 100 Users",
    desc: "We launched in beta and onboarded our first 100 residents and 20 verified service providers.",
    icon: "🚀",
    image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=400&auto=format&fit=crop",
  },
  {
    year: "2025",
    title: "Growing Strong",
    desc: "Now serving 500+ residents with 100+ verified providers across multiple communities.",
    icon: "📈",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&auto=format&fit=crop",
  },
];

const values = [
  {
    icon: "🤝",
    title: "Trust",
    desc: "Every provider is verified before they can offer services. We never compromise on safety.",
    color: "bg-purple-50 border-purple-200",
    iconBg: "bg-purple-100",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&auto=format&fit=crop",
  },
  {
    icon: "⚡",
    title: "Speed",
    desc: "Get connected with a service provider within minutes, not days.",
    color: "bg-indigo-50 border-indigo-200",
    iconBg: "bg-indigo-100",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&auto=format&fit=crop",
  },
  {
    icon: "💬",
    title: "Transparency",
    desc: "Real reviews from real residents. No fake ratings, no hidden fees.",
    color: "bg-blue-50 border-blue-200",
    iconBg: "bg-blue-100",
    image: "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=400&auto=format&fit=crop",
  },
  {
    icon: "🌍",
    title: "Community",
    desc: "We believe strong communities are built on helping each other.",
    color: "bg-teal-50 border-teal-200",
    iconBg: "bg-teal-100",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&auto=format&fit=crop",
  },
];

const faqs = [
  {
    q: "How do I become a service provider?",
    a: "Register as a Service Provider, add your services, and wait for Admin approval. Once approved, residents can find and request your services.",
  },
  {
    q: "Is CiviNest free to use?",
    a: "Yes! Residents can browse and request services for free. Service providers can list their services without any upfront cost.",
  },
  {
    q: "How are providers verified?",
    a: "Our admin team manually reviews every provider application before approving them. This ensures only trusted professionals are on the platform.",
  },
  {
    q: "What if I am not satisfied with the service?",
    a: "You can leave a review and rating, and also submit a complaint through your dashboard. Our admin team will investigate and resolve it.",
  },
];

export default function About() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="bg-white">

      {/* ── Hero Banner ── */}
      <section className="relative h-[500px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&auto=format&fit=crop"
          alt="Community"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-secondary/70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4 z-10">
          <span className="bg-white/20 text-white text-sm px-4 py-1.5 rounded-full mb-6 inline-block backdrop-blur-sm">
            🏘️ About CiviNest
          </span>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 drop-shadow-lg">
            We Connect
            <span className="block text-indigo-200">Communities</span>
          </h1>
          <p className="text-lg md:text-xl text-indigo-100 max-w-2xl mx-auto">
            Bridging the gap between residents and trusted local service providers.
          </p>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center bg-gray-50 rounded-2xl p-6 hover:shadow-md transition">
              <div className="text-4xl mb-2">{s.icon}</div>
              <p className="text-3xl font-bold text-primary">{s.number}</p>
              <p className="text-gray-500 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Our Story ── */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&auto=format&fit=crop"
              alt="Our Story"
              className="w-full h-80 object-cover rounded-2xl shadow-xl"
            />
            <img
              src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=300&auto=format&fit=crop"
              alt="Community"
              className="absolute -bottom-6 -right-6 w-40 h-40 object-cover rounded-2xl shadow-xl border-4 border-white"
            />
            <div className="absolute -top-4 -left-4 bg-primary text-white px-4 py-2 rounded-xl shadow font-bold text-sm">
              Est. 2023 🏠
            </div>
          </div>

          {/* Text */}
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Our Story
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-6 leading-tight">
              Born from a real
              <span className="text-primary"> community problem</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              It started with a simple frustration — finding a reliable plumber
              in your neighborhood shouldn't require asking 10 different people
              or scrolling through endless social media posts.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              We built CiviNest to solve exactly that. A single platform where
              residents can find verified, rated service providers from their
              own community.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Today, we are proud to serve hundreds of residents and providers,
              with a mission to make every community more self-sufficient and connected.
            </p>
          </div>
        </div>
      </section>

      {/* ── Values with images ── */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              What We Stand For
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className={`${v.color} border rounded-2xl overflow-hidden hover:shadow-lg transition group`}>
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={v.image}
                    alt={v.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/30" />
                  <div className={`absolute bottom-3 left-3 ${v.iconBg} w-10 h-10 rounded-xl flex items-center justify-center text-xl shadow`}>
                    {v.icon}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{v.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline with images ── */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Our Journey
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2">How we got here</h2>
        </div>
        <div className="space-y-8">
          {timeline.map((item, index) => (
            <div
              key={item.year}
              className={`flex flex-col md:flex-row gap-6 items-center ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className="w-full md:w-1/2">
                <div className="relative rounded-2xl overflow-hidden shadow-lg h-52">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute top-3 left-3 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                    {item.year}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="w-full md:w-1/2">
                <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h3 className="font-bold text-gray-900 text-xl mb-2">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Team with real images ── */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              The People
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2">Meet Our Team</h2>
            <p className="text-gray-500 mt-2">The passionate people behind CiviNest</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className={`absolute bottom-3 right-3 ${member.color} text-white text-xs font-bold px-2 py-1 rounded-lg`}>
                    {member.role}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 text-lg">{member.name}</h3>
                  <p className="text-gray-400 text-xs mt-2 italic">"{member.quote}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Community Image Banner ── */}
      <section className="relative h-64 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1600&auto=format&fit=crop"
          alt="Community Together"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            Stronger Together 🤝
          </h2>
          <p className="text-indigo-200 max-w-xl">
            Every great community starts with people who care about each other.
          </p>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              FAQ
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition"
                >
                  <span className="font-semibold text-gray-900">{faq.q}</span>
                  <span className={`text-primary text-xl transition-transform duration-300 ${openFaq === index ? "rotate-45" : ""}`}>
                    +
                  </span>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&auto=format&fit=crop"
          alt="CTA Background"
          className="w-full h-72 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-secondary/90" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <h2 className="text-4xl font-bold mb-3">Ready to join CiviNest?</h2>
          <p className="text-indigo-200 mb-8 max-w-xl mx-auto">
            Whether you are a resident looking for services or a provider ready to grow —
            CiviNest is your community platform.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/register"
              className="bg-white text-primary font-semibold px-8 py-3 rounded-full hover:bg-indigo-50 transition shadow-lg"
            >
              Get Started Free
            </Link>
            <Link
              to="/services"
              className="border-2 border-white text-white font-semibold px-8 py-3 rounded-full hover:bg-white/10 transition"
            >
              Browse Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}