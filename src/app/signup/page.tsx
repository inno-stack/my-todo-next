// src/pages/signup.tsx
"use client"; // ✅ Add this line at the very top

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "../hooks/useAuth"; // ✅ use @ alias for clean imports
import PasswordInput from "../components/PasswordInput";
import LoadingOverlay from "../components/LoadingOverlay";

export default function Signup() {
  const { signup, loading, message, error } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    await signup(email, password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-gray-900 via-gray-800 to-gray-700 flex items-center justify-center">
      <LoadingOverlay show={loading} />
      <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-8 w-full max-w-md">
        <h2 className="text-white text-3xl font-bold mb-6 text-center">
          Create Account
        </h2>

        <form onSubmit={handleSignup}>
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 mb-4 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <PasswordInput
            value={password}
            onChange={(val) => setPassword(val)}
            placeholder="Password"
          />

          {error && <p className="text-red-400 text-sm mb-2">{error}</p>}
          {message && <p className="text-green-400 text-sm mb-2">{message}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-lg transition disabled:opacity-60"
          >
            {loading ? "Please wait..." : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-sm mt-4 text-gray-300">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-indigo-400 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
