"use client";

import { FormEvent, useState } from "react";
import { Lock, Mail, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");

    // Temporary frontend login
    if (
      email === "admin@kvmhomelift.com" &&
      password === "admin123"
    ) {
      router.push("/admin/dashboard");
      return;
    }

    setError("Invalid email or password.");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6">
      <div className="w-full max-w-md">

        {/* Brand */}
        <div className="mb-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500">
            <Lock className="text-slate-950" size={28} />
          </div>

          <h1 className="mt-6 text-3xl font-bold text-white">
            KVM Admin
          </h1>

          <p className="mt-2 text-sm text-white/50">
            Home Lift Management Portal
          </p>
        </div>

        {/* Login Card */}
        <div className="rounded-3xl bg-white p-8 shadow-2xl">

          <h2 className="text-2xl font-bold text-slate-950">
            Welcome back
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Sign in to manage your website.
          </p>

          <form
            onSubmit={handleLogin}
            className="mt-8 space-y-5"
          >

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Email
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@kvmhomelift.com"
                  required
                  className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                />
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3.5 font-semibold text-white transition hover:bg-amber-500 hover:text-slate-950"
            >
              Sign In
              <ArrowRight size={18} />
            </button>

          </form>

          <p className="mt-6 text-center text-xs text-slate-400">
            KVM Home Lift • Admin Portal
          </p>

        </div>
      </div>
    </main>
  );
}