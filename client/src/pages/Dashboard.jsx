import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import Sidebar from "../components/dashboard/Sidebar";

import ResidentHome from "../components/dashboard/resident/ResidentHome";
import MyRequests from "../components/dashboard/resident/MyRequests";
import MyComplaints from "../components/dashboard/resident/MyComplaints";
import LostFound from "../components/dashboard/resident/LostFound";
import CommunityEvents from "../components/dashboard/resident/CommunityEvents";
import ProfileUpdate from "../components/dashboard/resident/ProfileUpdate";

import ProviderHome from "../components/dashboard/provider/ProviderHome";
import ManageServices from "../components/dashboard/provider/ManageServices";
import IncomingRequests from "../components/dashboard/provider/IncomingRequests";

import AdminHome from "../components/dashboard/admin/AdminHome";
import ManageUsers from "../components/dashboard/admin/ManageUsers";
import ManageNotices from "../components/dashboard/admin/ManageNotices";
import ManageEvents from "../components/dashboard/admin/ManageEvents";
import ManageComplaints from "../components/dashboard/admin/ManageComplaints";
import ApproveProviders from "../components/dashboard/admin/ApproveProviders";

export default function Dashboard() {
  const { userRole, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-gray-400 text-sm">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-4 md:p-6 overflow-y-auto pt-20 md:pt-6">
        <Routes>
          {userRole === "resident" && (
            <>
              <Route index element={<ResidentHome />} />
              <Route path="my-requests" element={<MyRequests />} />
              <Route path="complaints" element={<MyComplaints />} />
              <Route path="lost-found" element={<LostFound />} />
              <Route path="events" element={<CommunityEvents />} />
              <Route path="profile" element={<ProfileUpdate />} />
            </>
          )}

          {userRole === "provider" && (
            <>
              <Route index element={<ProviderHome />} />
              <Route path="my-services" element={<ManageServices />} />
              <Route path="incoming-requests" element={<IncomingRequests />} />
              <Route path="profile" element={<ProfileUpdate />} />
            </>
          )}

          {userRole === "admin" && (
            <>
              <Route index element={<AdminHome />} />
              <Route path="users" element={<ManageUsers />} />
              <Route path="providers" element={<ApproveProviders />} />
              <Route path="notices" element={<ManageNotices />} />
              <Route path="events" element={<ManageEvents />} />
              <Route path="complaints" element={<ManageComplaints />} />
              <Route path="profile" element={<ProfileUpdate />} />
            </>
          )}

          {!userRole && (
            <Route
              index
              element={
                <div className="text-center py-20 text-gray-400">
                  <p className="text-xl font-semibold">No role assigned.</p>
                  <p className="text-sm mt-2">Please contact admin.</p>
                </div>
              }
            />
          )}

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
    </div>
  );
}