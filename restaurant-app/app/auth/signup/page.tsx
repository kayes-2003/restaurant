"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Eye, EyeOff, Mail, Lock, User, ChefHat, Shield } from "lucide-react";
import { signUp } from "../actions";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const searchParams = useSearchParams();
  const role = searchParams.get("role") ?? "customer";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await signUp(formData);
      if (result?.error) setError(result.error);
    });
  }

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        <div className="flex items-center gap-2 mb-8">
          <ChefHat className="text-orange-500" size={28} />
          <span className="font-display text-xl font-bold text-stone-900 dark:text-white">Savoria</span>
        </div>

        {/* Role badge */}
        <div className="flex gap-2 mb-6">
          <Link href="/signup"
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition ${
              role === "customer"
                ? "bg-orange-500 text-white"
                : "bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400"
            }`}>
            <User size={14} /> Customer
          </Link>
          <Link href="/signup?role=admin"
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition ${
              role === "admin"
                ? "bg-stone-800 dark:bg-white text-white dark:text-stone-900"
                : "bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400"
            }`}>
            <Shield size={14} /> Admin
          </Link>
        </div>

        <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-white mb-2">
          Create account
        </h1>
        <p className="text-stone-500 dark:text-stone-400 mb-8">
          {role === "admin"
            ? "Set up your restaurant admin account"
            : "Join us for a delicious experience"}
        </p>

        {error && (
          <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <input type="hidden" name="role" value={role} />

          {/* Full name */}
          <div>
            <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">
              Full name
            </label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
              <input name="full_name" type="text" required placeholder="John Doe"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition" />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">
              Email
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
              <input name="email" type="email" required placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition" />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
              <input name="password" type={showPassword ? "text" : "password"} required minLength={6} placeholder="Min. 6 characters"
                className="w-full pl-10 pr-12 py-3 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition" />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600">
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={isPending}
            className={`w-full py-3 font-semibold rounded-xl transition-colors text-white ${
              role === "admin"
                ? "bg-stone-800 hover:bg-stone-700 dark:bg-white dark:text-stone-900 dark:hover:bg-stone-100"
                : "bg-orange-500 hover:bg-orange-600"
            } disabled:opacity-60`}>
            {isPending ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-stone-500 dark:text-stone-400">
          Already have an account?{" "}
          <Link href="/login" className="text-orange-500 hover:text-orange-600 font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}