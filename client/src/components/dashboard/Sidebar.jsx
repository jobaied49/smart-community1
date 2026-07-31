import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

const residentLinks = [
  { to: "/dashboard", label: "🏠 Overview", end: true },
  { to: "/dashboard/my-requests", label: "📋 My Requests" },
  { to: "/dashboard/complaints", label: "⚠️ Complaints" },
  { to: "/dashboard/lost-found", label: "🔍 Lost & Found" },
  { to: "/dashboard/events", label: "📅 Community Events" },
  { to: "/dashboard/profile", label: "👤 My Profile" },
];

const providerLinks = [
  { to: "/dashboard", label: "🏠 Overview", end: true },
  { to: "/dashboard/my-services", label: "🛠️ My Services" },
  { to: "/dashboard/incoming-requests", label: "📥 Incoming Requests" },
  { to: "/dashboard/profile", label: "👤 My Profile" },
];

const adminLinks = [
  { to: "/dashboard", label: "🏠 Overview", end: true },
  { to: "/dashboard/users", label: "👥 Manage Users" },
  { to: "/dashboard/providers", label: "✅ Approve Providers" },
  { to: "/dashboard/notices", label: "📢 Notices" },
  { to: "/dashboard/events", label: "📅 Events" },
  { to: "/dashboard/complaints", label: "⚠️ Complaints" },
  { to: "/dashboard/profile", label: "👤 My Profile" },
];

export default function Sidebar() {
  const { user, userRole, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const links =
    userRole === "admin"
      ? adminLinks
      : userRole === "provider"
      ? providerLinks
      : residentLinks;

  return (
    <>
      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-white shadow flex items-center justify-between px-4 py-3">
        <p className="font-bold text-primary text-lg">CiviNest</p>
        <button
          onClick={() => setOpen(!open)}
          className="text-gray-600 text-2xl focus:outline-none"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile overlay */}
      {open && (
        <div
          className="md:hidden fixed inset-0 bg-black/40 z-30"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:static top-0 left-0 h-full z-40
          w-64 bg-white shadow-lg flex flex-col
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        {/* Logo */}
        <div className="p-5 border-b mt-14 md:mt-0">
          <p className="font-bold text-primary text-xl">CiviNest</p>
          <p className="text-xs text-gray-400 capitalize mt-0.5">
            {userRole} panel
          </p>
        </div>

        {/* User info */}
        <div className="p-4 border-b flex items-center gap-3">
          <img
            src={
              user?.photoURL ||
              `https://ui-avatars.com/api/?name=${user?.displayName}&background=4F46E5&color=fff`
            }
            alt="avatar"
            className="w-10 h-10 rounded-full object-cover border-2 border-primary"
          />
          <div className="overflow-hidden">
            <p className="text-sm font-semibold text-gray-900 truncate">
              {user?.displayName}
            </p>
            <p className="text-xs text-gray-400 truncate">{user?.email}</p>
          </div>
        </div>

        {/* Nav links */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center px-4 py-2.5 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? "bg-primary text-white shadow-sm"
                    : "text-gray-600 hover:bg-indigo-50 hover:text-primary"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t">
          <button
            onClick={logout}
            className="w-full text-sm text-red-500 border border-red-200 py-2.5 rounded-lg hover:bg-red-50 transition font-medium"
          >
            🚪 Logout
          </button>
        </div>
      </aside>
    </>
  );
}