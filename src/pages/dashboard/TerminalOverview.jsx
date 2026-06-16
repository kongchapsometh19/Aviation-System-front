import React, { useState, useEffect } from "react";
import api from "../../services/api";

const TerminalOverview = () => {
  const [stats, setStats] = useState({
    total_students: 0,
    total_flight_hours: 0,
    active_medical_class1: 0,
    total_users: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get("v1/academic/dashboard-stats");
        setStats(response.data.data);
        setLoading(false);
      } catch (err) {
        console.error("Failed to load dashboard statistics.", err);
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="p-6 bg-slate-900 rounded-xl border border-slate-800 text-slate-100">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-amber-500">
          CAAMS Terminal Operational
        </h2>
        <p className="text-sm text-slate-400">
          Welcome back to the Flight Academy Core Ecosystem. Select a module
          from the terminal menu to begin audit operations.
        </p>
      </div>

      {/* ផ្ទាំង Stats Cards Grid Layout (Number 2) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* កាតទី ១: ចំនួនសិស្សសរុប */}
        <div className="p-5 bg-slate-800/30 border border-slate-800/80 rounded-xl hover:border-slate-700/50 transition-all">
          <div className="text-xs text-slate-400 uppercase font-semibold tracking-wider">
            Flight Trainees
          </div>
          <div className="text-3xl font-bold text-slate-100 mt-2 font-mono">
            {loading ? "..." : stats.total_students}
          </div>
          <p className="text-xs text-slate-500 mt-1">Active in roster</p>
        </div>

        {/* កាតទី ២: ម៉ោងហោះហើរសរុប */}
        <div className="p-5 bg-slate-800/30 border border-slate-800/80 rounded-xl hover:border-slate-700/50 transition-all">
          <div className="text-xs text-slate-400 uppercase font-semibold tracking-wider">
            Accumulated Hours
          </div>
          <div className="text-3xl font-bold text-emerald-400 mt-2 font-mono">
            {loading ? "..." : `${stats.total_flight_hours.toFixed(2)} Hrs`}
          </div>
          <p className="text-xs text-emerald-500/70 mt-1">Total academy logs</p>
        </div>

        {/* កាតទី ៣: លិខិតសុខភាព Class 1 */}
        <div className="p-5 bg-slate-800/30 border border-slate-800/80 rounded-xl hover:border-slate-700/50 transition-all">
          <div className="text-xs text-slate-400 uppercase font-semibold tracking-wider">
            Medical (Class 1)
          </div>
          <div className="text-3xl font-bold text-amber-500 mt-2 font-mono">
            {loading ? "..." : stats.active_medical_class1}
          </div>
          <p className="text-xs text-amber-500/60 mt-1">Commercial fitness</p>
        </div>

        {/* កាតទី ៤: គណនីប្រើប្រាស់សរុប */}
        <div className="p-5 bg-slate-800/30 border border-slate-800/80 rounded-xl hover:border-slate-700/50 transition-all">
          <div className="text-xs text-slate-400 uppercase font-semibold tracking-wider">
            System Users
          </div>
          <div className="text-3xl font-bold text-indigo-400 mt-2 font-mono">
            {loading ? "..." : stats.total_users}
          </div>
          <p className="text-xs text-indigo-500/70 mt-1">
            Core registered accounts
          </p>
        </div>
      </div>
    </div>
  );
};

export default TerminalOverview;
