"use client";

import Link from "next/link";
import { Home, ChevronRight } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/hooks/useAuth";

export default function AccountHeader() {
  const { user, profile } = useAuth();
  const fullName = profile?.full_name || "";
  const avatarUrl = profile?.avatar_url || "";
  const email = user?.email || "";

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <nav className="flex items-center gap-2 text-sm" aria-label="Breadcrumb">
            <Link href="/" className="text-zinc-500 hover:text-[#00d4aa] transition-colors">
              <Home className="w-4 h-4" />
            </Link>
            <ChevronRight className="w-4 h-4 text-zinc-700" />
            <Link href="/dashboard" className="text-zinc-500 hover:text-[#00d4aa] transition-colors">
              Dashboard
            </Link>
            <ChevronRight className="w-4 h-4 text-zinc-700" />
            <span className="text-zinc-200 font-medium">Account</span>
          </nav>
          <Avatar className="w-8 h-8 border border-zinc-800">
            <AvatarImage src={avatarUrl} alt={fullName || "User"} />
            <AvatarFallback className="bg-gradient-to-br from-[#00d4aa] to-[#00b894] text-white text-xs">
              {fullName?.charAt(0) || email?.charAt(0) || "U"}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}