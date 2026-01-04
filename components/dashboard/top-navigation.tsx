"use client";

import { Search, Mail, Bell, ChevronDown } from "lucide-react";
import { User } from "@/lib/types/dashboard";

interface TopNavigationProps {
  user?: User;
}

export function TopNavigation({ user }: TopNavigationProps) {
  return (
    <header className="fixed top-0 left-0 lg:left-[312px] right-0 z-30 h-[94px] bg-white flex items-center justify-between px-6 border-b border-gray-100">
      {/* Search */}
      <div className="flex items-center gap-3 px-3 py-2 rounded-[10px] bg-bg-tertiary w-full max-w-[350px]">
        <Search className="w-6 h-6 text-text-placeholder" strokeWidth={1.5} />
        <input
          type="text"
          placeholder="Search Product or name"
          className="flex-1 bg-transparent text-[13px] font-medium leading-4 tracking-[-0.13px] text-text-placeholder placeholder:text-text-placeholder focus:outline-none"
        />
      </div>

      {/* Right Menu */}
      <div className="flex items-center gap-8">
        {/* Messages */}
        <button className="relative p-1 text-[#BBBBBB] hover:text-gray-600 transition-colors">
          <Mail className="w-8 h-8" strokeWidth={1.5} />
        </button>

        {/* Notifications */}
        <button className="relative p-1 text-[#BBBBBB] hover:text-gray-600 transition-colors">
          <Bell className="w-8 h-8" strokeWidth={1.5} />
        </button>

        {/* User Profile */}
        <button className="flex items-center gap-4 px-4 py-2.5 hover:bg-gray-50 rounded-xl transition-colors">
          <div className="flex items-center gap-2">
            <div className="w-[30px] h-[30px] rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white text-sm font-semibold">
              {user?.name?.charAt(0) || "R"}
            </div>
            <span className="text-[15px] font-semibold leading-6 tracking-[-0.15px] text-black">
              {user?.name || "Rifqi Arkaanul"}
            </span>
          </div>
          <ChevronDown className="w-6 h-6 text-[#D9D9D9]" strokeWidth={1.5} />
        </button>
      </div>
    </header>
  );
}
