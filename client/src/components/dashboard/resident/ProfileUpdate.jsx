import { useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import axios from "axios";
import toast from "react-hot-toast";

export default function ProfileUpdate() {
  const { user, updateUserProfile } = useAuth();
  const [form, setForm] = useState({
    name: user?.displayName || "",
    photoURL: user?.photoURL || "",
  });
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(user?.photoURL || "");

  const handlePhotoChange = (e) => {
    const url = e.target.value;
    setForm({ ...form, photoURL: url });
    setPreview(url);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user?.email) return toast.error("User not logged in!");
    setLoading(true);

    try {
      await updateUserProfile(form.name, form.photoURL);
    } catch (err) {
      console.warn("Firebase update warning:", err.message);
    }

    try {
      await axios.patch(
  `${import.meta.env.VITE_API_URL}/users/profile`,
  {
    email: user.email,
    name: form.name,
    photoURL: form.photoURL,
  }
);
      toast.success("Profile updated successfully! ✅");
    } catch (err) {
      console.error("MongoDB update error:", err.message);
      toast.error("Failed to update profile. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const avatarUrl =
    preview ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      user?.displayName || "User"
    )}&background=4F46E5&color=fff&size=128`;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900">My Profile</h2>
      <div className="max-w-2xl space-y-5">

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow p-8">

          {/* Avatar */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative">
              <img
                src={avatarUrl}
                alt="Profile"
                className="w-28 h-28 rounded-full object-cover border-4 border-indigo-500 shadow-lg"
                onError={(e) => {
                  e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                    user?.displayName || "User"
                  )}&background=4F46E5&color=fff&size=128`;
                }}
              />
              <div className="absolute bottom-1 right-1 w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white text-sm shadow">
                ✏️
              </div>
            </div>
            <p className="text-gray-500 text-sm mt-3">
              Update your photo URL below
            </p>
          </div>

          {/* Badges */}
          <div className="flex gap-3 justify-center mb-8 flex-wrap">
            <span className="bg-indigo-50 text-indigo-700 text-xs px-4 py-1.5 rounded-full font-medium">
              {user?.email}
            </span>
            <span className="bg-green-50 text-green-700 text-xs px-4 py-1.5 rounded-full font-medium">
              ✅ Verified Account
            </span>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Full Name
              </label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your full name"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Email Address
              </label>
              <input
                value={user?.email || ""}
                readOnly
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-400 bg-gray-50 cursor-not-allowed"
              />
              <p className="text-xs text-gray-400 mt-1">
                Email cannot be changed
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Profile Photo URL
              </label>
              <input
                value={form.photoURL}
                onChange={handlePhotoChange}
                placeholder="https://example.com/your-photo.jpg"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
              />
              <p className="text-xs text-gray-400 mt-1">
                Paste any image URL — it will preview above
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Updating...
                </>
              ) : (
                "Update Profile"
              )}
            </button>
          </form>
        </div>

        {/* Account Info Card */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="font-semibold text-gray-900 mb-4">
            Account Information
          </h3>
          <div className="space-y-1">
            {[
              { label: "Display Name", value: user?.displayName || "Not set" },
              { label: "Email", value: user?.email || "N/A" },
              {
                label: "Account Created",
                value: user?.metadata?.creationTime
                  ? new Date(user.metadata.creationTime).toLocaleDateString(
                      "en-BD",
                      { year: "numeric", month: "long", day: "numeric" }
                    )
                  : "N/A",
              },
              {
                label: "Last Sign In",
                value: user?.metadata?.lastSignInTime
                  ? new Date(user.metadata.lastSignInTime).toLocaleDateString(
                      "en-BD",
                      { year: "numeric", month: "long", day: "numeric" }
                    )
                  : "N/A",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex justify-between items-center py-2.5 border-b border-gray-50 last:border-0"
              >
                <span className="text-gray-500 text-sm">{item.label}</span>
                <span className="text-gray-900 text-sm font-medium">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}