import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out!");
  };

  const links = (
    <>
      <NavLink to="/" className={({ isActive }) => isActive ? "text-primary font-semibold" : "hover:text-primary"}>Home</NavLink>
      <NavLink to="/services" className={({ isActive }) => isActive ? "text-primary font-semibold" : "hover:text-primary"}>Services</NavLink>
      <NavLink to="/about" className={({ isActive }) => isActive ? "text-primary font-semibold" : "hover:text-primary"}>About</NavLink>
      <NavLink to="/contact" className={({ isActive }) => isActive ? "text-primary font-semibold" : "hover:text-primary"}>Contact</NavLink>
    </>
  );

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-primary">CiviNest</Link>
        <div className="hidden md:flex gap-6 items-center">{links}</div>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link to="/dashboard" className="text-sm bg-primary text-white px-4 py-2 rounded-lg hover:bg-secondary transition">Dashboard</Link>
              <button onClick={handleLogout} className="text-sm border border-primary text-primary px-4 py-2 rounded-lg hover:bg-primary hover:text-white transition">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm border border-primary text-primary px-4 py-2 rounded-lg">Login</Link>
              <Link to="/register" className="text-sm bg-primary text-white px-4 py-2 rounded-lg">Register</Link>
            </>
          )}
          <button className="md:hidden" onClick={() => setOpen(!open)}>☰</button>
        </div>
      </div>
      {open && (
        <div className="md:hidden flex flex-col gap-3 px-4 pb-3">{links}</div>
      )}
    </nav>
  );
}