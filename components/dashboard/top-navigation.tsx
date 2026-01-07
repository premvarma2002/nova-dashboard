"use client";

import { Search, Mail, Bell, ChevronDown } from "lucide-react";
import { User } from "@/lib/types/dashboard";

interface TopNavigationProps {
  user?: User;
}

export function TopNavigation({ user }: TopNavigationProps) {
  return (
    <header className="fixed top-0 left-0 lg:left-[312px] right-0 z-30 h-[94px] bg-bg-primary dark:bg-bg-primary flex items-center justify-between px-6 border-b border-gray-100 dark:border-[#3a3a3a]">
      {/* Search */}
      <div className="flex items-center gap-3 px-3 py-2 rounded-[10px] bg-bg-tertiary dark:bg-[#2a2a2a] w-full max-w-[350px]">
        <Search className="w-6 h-6 text-text-placeholder dark:text-gray-500" strokeWidth={1.5} />
        <input
          type="text"
          placeholder="Search Product or name"
          className="flex-1 bg-transparent text-[13px] font-medium leading-4 tracking-[-0.13px] text-text-placeholder dark:text-gray-400 placeholder:text-text-placeholder dark:placeholder:text-gray-600 focus:outline-none"
        />
      </div>

      {/* Right Menu */}
      <div className="flex items-center gap-8">
        {/* Messages */}
        <button className="relative p-1 text-[#BBBBBB] dark:text-gray-600 hover:text-gray-600 dark:hover:text-gray-400 transition-colors">
          <Mail className="w-8 h-8" strokeWidth={1.5} />
        </button>

        {/* Notifications */}
        <button className="relative p-1 text-[#BBBBBB] dark:text-gray-600 hover:text-gray-600 dark:hover:text-gray-400 transition-colors">
          <Bell className="w-8 h-8" strokeWidth={1.5} />
        </button>

        {/* User Profile */}
        <button className="flex items-center gap-4 px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-[#2a2a2a] rounded-xl transition-colors">
          <div className="flex items-center gap-2">
            <div className="w-[30px] h-[30px] rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white text-sm font-semibold">
              {user?.name?.charAt(0) || "R"}
            </div>
            <span className="text-[15px] font-semibold leading-6 tracking-[-0.15px] text-text-primary dark:text-white">
              {user?.name || "Rifqi Arkaanul"}
            </span>
          </div>
          <ChevronDown className="w-6 h-6 text-[#D9D9D9] dark:text-gray-600" strokeWidth={1.5} />
        </button>
      </div>
    </header>
  );
}
