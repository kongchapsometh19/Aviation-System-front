import React from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

export default function DashboardLayout() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("caams_user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("caams_token");
    localStorage.removeItem("caams_user");
    navigate("/login");
  };

  return (
    <div className="flex bg-slate-950 min-h-screen text-slate-100">
      {/* SIDEBAR NAVIGATION */}
      <div className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between">
        <div className="p-6">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-amber-500 tracking-wider">
              CAAMS CORE
            </h1>
            <p className="text-xs text-slate-400 font-mono">
              Flight Academy Portal
            </p>
          </div>

          <nav className="space-y-2">
            <Link
              to="/dashboard"
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-amber-500 transition-colors"
            >
              <span className="text-sm font-medium">Terminal Overview</span>
            </Link>

            {/* ◄── ប៊ូតុងចុចទៅកាន់ទំព័រគ្រប់គ្រងនិស្សិតអាកាសចរណ៍ */}
            <Link
              to="/dashboard/students"
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-amber-500 transition-colors"
            >
              <span className="text-sm font-medium">Student Management</span>
            </Link>
          </nav>
        </div>

        {/* USER PROFILE & LOGOUT */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/50">
          <div className="mb-3">
            <p className="text-sm font-semibold text-slate-200">
              {user.name || "Aviation Admin"}
            </p>
            <p className="text-xs text-slate-400 truncate">
              {user.email || "admin@caams.gov.kh"}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full text-center px-4 py-2 bg-red-900/30 hover:bg-red-900/50 text-red-400 border border-red-500/20 rounded-lg text-xs font-semibold transition-colors"
          >
            Disconnect Terminal
          </button>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col">
        <header className="h-16 border-b border-slate-800 flex items-center justify-end px-8 bg-slate-900/30">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="text-xs font-mono text-slate-400 tracking-wide">
              SYSTEM: SECURE_CONNECTED
            </span>
          </div>
        </header>

        <main className="p-8 flex-1 overflow-y-auto">
          {/* ◄── ទីតាំងដែលសាច់កូដនៃទំព័រនីមួយៗ (ដូចជា StudentList) នឹងត្រូវយកមកចាក់បង្ហាញ */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
