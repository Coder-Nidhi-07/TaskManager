import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../features/authSlice";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((s) => s.auth);

  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(loginUser(form));
    if (res.payload?.success) navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8">
      <div className="w-full max-w-sm bg-white border border-gray-200 rounded-2xl shadow-md p-6">
        {/* Header */}
        <div className="flex flex-col items-center gap-2 mb-4">
          <div className="w-14 h-14 flex items-center justify-center rounded-full bg-black text-white text-xl font-semibold">
            TM
          </div>
          <h1 className="text-xl font-semibold text-gray-900">Welcome back</h1>
          <p className="text-xs text-gray-500 text-center">
            Sign in to continue to Todo Manager
          </p>
        </div>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit} noValidate>
          <div>
            <label htmlFor="email" className="block text-xs font-medium text-gray-700 mb-1">
              Email
            </label>
            <div className="flex items-center gap-2 rounded-md border border-gray-200 px-3 py-2 focus-within:ring-2 focus-within:ring-black">
              <svg className="w-4 h-4 text-gray-500" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M3 8.5v7.75A2.75 2.75 0 0 0 5.75 19h12.5A2.75 2.75 0 0 0 21 16.25V8.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M21 8.5L12 13 3 8.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full text-sm placeholder-gray-400 focus:outline-none"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-xs font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="flex items-center gap-2 rounded-md border border-gray-200 px-3 py-2 focus-within:ring-2 focus-within:ring-black">
              <svg className="w-4 h-4 text-gray-500" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="11" width="18" height="10" rx="2" stroke="currentColor" strokeWidth="1.25"/>
                <path d="M7 11V8a5 5 0 0 1 10 0v3" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <input
                id="password"
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full text-sm placeholder-gray-400 focus:outline-none"
                placeholder="Enter your password"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-black text-white text-sm font-medium shadow-sm hover:opacity-95 transition disabled:opacity-60"
            disabled={loading}
          >
            {loading ? (
              <>
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 2v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M12 18v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.25"/>
                  <path d="M4.93 4.93l2.83 2.83" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M16.24 16.24l2.83 2.83" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.25"/>
                </svg>
                <span>Logging in...</span>
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-4 text-center text-sm text-gray-600">
          Don’t have an account?{" "}
          <button
            onClick={() => navigate("/register")}
            className="text-black font-medium underline underline-offset-2"
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
}
