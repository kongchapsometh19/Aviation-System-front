import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [uiError, setUiError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUiError("");
    setIsSubmitting(true);

    const result = await login(email, password);
    if (result.success) {
      navigate("/dashboard");
    } else {
      setUiError(result.error);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-md w-full space-y-8 p-10 bg-slate-800 rounded-xl shadow-2xl border border-slate-700 z-10">
        <div>
          <div className="flex justify-center">
            <span className="text-4xl text-amber-500 font-bold tracking-wider">
              CAAMS
            </span>
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-white">
            Civil Aviation Academy
          </h2>
          <p className="mt-2 text-center text-sm text-slate-400">
            Management Portal Login
          </p>
        </div>

        {uiError && (
          <div className="bg-red-500/20 border border-red-500 text-red-200 p-3 rounded-md text-sm text-center">
            {uiError}
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">
                Academic Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="appearance-none rounded-md block w-full px-3 py-2 border border-slate-600 bg-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 sm:text-sm"
                placeholder="username@caams.gov.kh"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">
                Security Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="appearance-none rounded-md block w-full px-3 py-2 border border-slate-600 bg-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 sm:text-sm"
                placeholder="••••••••••••"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex justify-center py-2.5 px-4 text-sm font-semibold rounded-md text-slate-900 bg-amber-500 hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-colors disabled:opacity-50"
            >
              {isSubmitting
                ? "Verifying profile credentials..."
                : "Secure Authorization"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
