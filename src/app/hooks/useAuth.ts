"use client";

import { useState } from "react";
import { useRouter } from "next/navigation"; // ✅ Correct for App Router
import { supabase } from "../lib/supabase";

export function useAuth() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // 🔐 Login
  const login = async (email: string, password: string) => {
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (signInError) throw signInError;

      setMessage("✅ Logged in successfully!");
      router.push("/dashboard");
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };

  // 👤 Signup
  const signup = async (email: string, password: string) => {
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const { error: signUpError } = await supabase.auth.signUp({
        email,
        password,
      });
      if (signUpError) throw signUpError;

      setMessage("✅ Sign-up successful! Check your email for confirmation.");
      router.push("/dashboard");
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };

  // 🚪 Logout
  const logout = async () => {
    try {
      await supabase.auth.signOut();
      setMessage("👋 Logged out successfully!");
      router.push("/login");
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred.");
      }
    }
  };

  return { login, signup, logout, loading, message, error };
}
