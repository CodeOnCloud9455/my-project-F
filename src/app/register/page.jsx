"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { useAuth } from "@/context/AuthContext";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Please fill all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      const data = await register(
        name.trim(),
        email.trim(),
        password
      );

      if (!data.success) {
        setError(
          data.message || "Registration failed."
        );
        return;
      }

      setSuccess(
        "Registration successful. Redirecting to login..."
      );

      setTimeout(() => {
        router.push("/login");
      }, 1000);
    } catch (error) {
      console.error("Register error:", error);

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

          {/* Logo */}
          <div className="mb-8 text-center">
            <div className="mb-4 text-4xl">
              🤖
            </div>

            <h1 className="text-3xl font-bold">
              ChatBot
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              Create your account
            </p>
          </div>

          {/* Register Card */}
          <div className="rounded-2xl border border-gray-800 bg-[#161b22] p-5 shadow-xl sm:p-7">

            <h2 className="text-xl font-semibold">
              Create account
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Start using your AI assistant.
            </p>

            {/* Error */}
            {error && (
              <div className="mt-5 rounded-lg border border-red-900 bg-red-950/40 px-4 py-3 text-sm text-red-400">
                {error}
              </div>
            )}

            {/* Success */}
            {success && (
              <div className="mt-5 rounded-lg border border-green-900 bg-green-950/40 px-4 py-3 text-sm text-green-400">
                {success}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="mt-6 space-y-5"
            >

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Name
                </label>

                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  placeholder="Enter your name"
                  autoComplete="name"
                  className="w-full rounded-lg border border-gray-700 bg-[#0d1117] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-green-500"
                />
              </div>

              {/* Email */}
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

              {/* Password */}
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
                  placeholder="Create a password"
                  autoComplete="new-password"
                  className="w-full rounded-lg border border-gray-700 bg-[#0d1117] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-green-500"
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-green-600 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-700"
              >
                {loading
                  ? "Creating account..."
                  : "Create Account"}
              </button>

            </form>

            {/* Login */}
            <div className="mt-6 border-t border-gray-800 pt-5 text-center text-sm text-gray-400">
              Already have an account?{" "}

              <Link
                href="/login"
                className="font-medium text-green-500 hover:text-green-400"
              >
                Sign in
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