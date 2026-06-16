import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import Login from "./pages/Login";
import DashboardLayout from "./layouts/DashboardLayout"; // ◄── Import Layout ថ្មី
import StudentList from "./views/academic/StudentList"; // ◄── Import ទំព័របញ្ជីឈ្មោះសិស្សដែលយើងទើបបង្កើតមុននេះ

// បង្កើត Component សម្រាប់បង្ហាញទំព័រដើម Dashboard Overview ជាបណ្តោះអាសន្ន
const DashboardOverview = () => (
  <div className="max-w-xl space-y-2">
    <h1 className="text-3xl font-bold text-amber-500">
      CAAMS Terminal Operational
    </h1>
    <p className="text-slate-400">
      Welcome back to the Flight Academy Core Ecosystem. Select a module from
      the terminal menu to begin audit operations.
    </p>
  </div>
);

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Route */}
          <Route path="/login" element={<Login />} />

          {/* ◄── Guarded Structural Ecosystem Layout */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            {/* ទំព័រដើមពេលចូលទៅកាន់ /dashboard */}
            <Route index element={<DashboardOverview />} />

            {/* ទំព័រ /dashboard/students */}
            <Route path="students" element={<StudentList />} />
          </Route>

          {/* Fallback Route */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
