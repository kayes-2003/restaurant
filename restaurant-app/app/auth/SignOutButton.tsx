"use client";

import { useTransition } from "react";
import { LogOut } from "lucide-react";
import { signOut } from "@/app/(auth)/actions";

export function SignOutButton({ className }: { className?: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      onClick={() => startTransition(() => signOut())}
      disabled={isPending}
      className={`flex items-center gap-2 text-sm font-medium text-stone-600 dark:text-stone-400 hover:text-red-500 dark:hover:text-red-400 transition-colors ${className}`}
    >
      <LogOut size={16} />
      {isPending ? "Signing out..." : "Sign out"}
    </button>
  );
}