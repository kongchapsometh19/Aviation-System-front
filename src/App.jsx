import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import Login from "./pages/Login";
import DashboardLayout from "./layouts/DashboardLayout"; 
import StudentList from "./views/academic/StudentList"; 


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

          {/* Guarded Structural Ecosystem Layout */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            {/* /dashboard */}
            <Route index element={<DashboardOverview />} />

            {/* /dashboard/students */}
            <Route path="students" element={<StudentList />} />
          </Route>

          {/* Fallback Route */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
