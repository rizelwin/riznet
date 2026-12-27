"use client";

import { ReactNode } from "react";
import AccountSidebar from "./AccountSidebar";
import AccountHeader from "./AccountHeader";

interface AccountLayoutProps {
  children: ReactNode;
  title: string;
  description?: string;
}

export default function AccountLayout({ children, title, description }: AccountLayoutProps) {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <AccountHeader />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <AccountSidebar />
          <div className="lg:col-span-9">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-zinc-100 mb-2">{title}</h1>
              {description && <p className="text-zinc-400">{description}</p>}
            </div>
            <div className="space-y-6 animate-in fade-in duration-300">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}