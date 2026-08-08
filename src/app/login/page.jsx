"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);

      const data = await login(
        email.trim(),
        password
      );

      if (!data.success) {
        setError(data.message || "Login failed.");
        return;
      }

      router.push("/");
    } catch (error) {
      console.error("Login error:", error);

      setError(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0d1117] px-4 py-8 text-white">

      <div className="flex min-h-screen items-center justify-center">

        <div className="w-full max-w-md">

          <div className="mb-8 text-center">

            <div className="mb-4 text-4xl">
              🤖
            </div>

            <h1 className="text-3xl font-bold">
              ChatBot
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              Sign in to continue
            </p>

          </div>

          <div className="rounded-2xl border border-gray-800 bg-[#161b22] p-5 shadow-xl sm:p-7">

            <h2 className="text-xl font-semibold">
              Welcome back
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Enter your account details.
            </p>

            {error && (
              <div className="mt-5 rounded-lg border border-red-900 bg-red-950/40 px-4 py-3 text-sm text-red-400">
                {error}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="mt-6 space-y-5"
            >

              <div>

                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Email
                </label>

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="w-full rounded-lg border border-gray-700 bg-[#0d1117] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-green-500"
                />

              </div>

              <div>

                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Password
                </label>

                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full rounded-lg border border-gray-700 bg-[#0d1117] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-green-500"
                />

              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-green-600 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-700"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>

            </form>

            <div className="mt-6 border-t border-gray-800 pt-5 text-center text-sm text-gray-400">

              Don't have an account?{" "}

              <Link
                href="/register"
                className="font-medium text-green-500 hover:text-green-400"
              >
                Create account
              </Link>

            </div>

          </div>

          <p className="mt-6 text-center text-xs text-gray-600">
            ChatBot
          </p>

        </div>

      </div>

    </main>
  );
}