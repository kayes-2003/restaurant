"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

interface AuthGuardProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
  fallback?: React.ReactNode;
}

export function AuthGuard({ children, requireAdmin = false, fallback }: AuthGuardProps) {
  const { user, profile, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user) router.push("/login");
      else if (requireAdmin && profile?.role !== "admin") router.push("/");
    }
  }, [user, profile, loading, requireAdmin, router]);

  if (loading) {
    return (
      fallback ?? (
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
        </div>
      )
    );
  }

  if (!user) return null;
  if (requireAdmin && profile?.role !== "admin") return null;

  return <>{children}</>;
}