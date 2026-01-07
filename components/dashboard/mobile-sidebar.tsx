"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  ShoppingBag,
  TrendingUp,
  Wallet,
  User,
  Settings,
  X,
  Menu,
  Sun,
  Moon
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: Home },
  { name: "Product", href: "/dashboard/product", icon: ShoppingBag },
  { name: "Sales Analytics", href: "/dashboard/analytics", icon: TrendingUp },
  { name: "Income", href: "/dashboard/income", icon: Wallet },
  { name: "Profile", href: "/dashboard/profile", icon: User },
];

export function MobileSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed top-6 left-6 z-50 p-2 bg-white rounded-lg shadow-md"
      >
        <Menu className="w-6 h-6 text-brand-primary-400" />
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 h-screen w-[312px] flex flex-col gap-11 bg-white p-6 transition-transform duration-300 lg:hidden dark:bg-[#1a1a1a]",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo & Close Button */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-[50px] h-[50px] rounded-xl bg-[#006EEF] flex items-center justify-center shadow-lg">
              <svg width="30" height="30" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.7036 18.4722C8.7036 18.1654 8.9523 17.9167 9.2592 17.9167H16.3425C16.6493 17.9167 16.8981 18.1654 16.8981 18.4722V25.5555C16.8981 25.8624 16.6493 26.1111 16.3425 26.1111H11.7592C10.0716 26.1111 8.7036 24.7431 8.7036 23.0555V18.4722Z" fill="white"/>
                <path d="M16.8979 26.3862C16.8979 26.2025 16.9907 26.0345 17.1398 25.9272C21.6894 22.6526 22.1382 17.3432 28.2236 17.9671C28.498 17.9952 28.7035 18.2309 28.7035 18.5067V25.4977C28.7035 25.8678 28.341 26.1232 27.9713 26.1403C24.956 26.2796 24.635 33.5254 17.4844 34.2609C17.1683 34.2934 16.8979 34.0428 16.8979 33.725V26.3862Z" fill="white"/>
                <path d="M28.7036 26.3862C28.7036 26.2025 28.7964 26.0345 28.9455 25.9272C33.4951 22.6526 33.9438 17.3432 40.0293 17.9671C40.3036 17.9952 40.5092 18.2309 40.5092 18.5067V25.4977C40.5092 25.8678 40.1467 26.1232 39.777 26.1403C36.7617 26.2796 36.4406 33.5254 29.2901 34.2609C28.974 34.2934 28.7036 34.0428 28.7036 33.725V26.3862Z" fill="white"/>
              </svg>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="w-[34px] h-[34px] flex items-center justify-center text-brand-primary-400">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 flex flex-col justify-between">
          <div className="flex flex-col gap-3">
            {navigation.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
              const Icon = item.icon;
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-3 rounded-xl text-[15px] font-semibold transition-all",
                    isActive 
                      ? "bg-brand-primary-50 text-brand-primary-400" 
                      : "text-text-placeholder hover:bg-gray-50"
                  )}
                >
                  <Icon className="w-6 h-6" />
                  <span className="leading-6 tracking-[-0.15px]">{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Settings & Theme */}
          <div className="flex flex-col gap-3">
            <div className="h-[2px] bg-[#F0F0F0] dark:bg-[#3a3a3a]"></div>

            <Link
              href="/dashboard/settings"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between gap-3 px-3 py-3 rounded-xl text-[15px] font-semibold text-text-placeholder dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-[#2a2a2a] transition-all"
            >
              <div className="flex items-center gap-3">
                <Settings className="w-6 h-6" />
                <span className="leading-6 tracking-[-0.15px]">Settings</span>
              </div>
            </Link>

            {/* Theme Switcher */}
            {mounted ? (
              <div className="flex p-[2px] justify-center items-center rounded-[9px] bg-[rgba(118,118,128,0.10)] dark:bg-[rgba(118,118,128,0.20)]">
                <button
                  onClick={() => setTheme("light")}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-1 py-2 px-0.5 rounded-[7px] transition-all",
                    theme === "light"
                      ? "bg-white shadow-sm border border-black/[0.04] dark:bg-[#3a3a3a] dark:border-white/[0.1]"
                      : ""
                  )}
                >
                  <Sun className={cn("w-[18px] h-[18px]", theme === "light" ? "text-brand-primary-400" : "text-text-placeholder dark:text-gray-500")} />
                  <span className={cn("text-[13px] font-[590] leading-[18px]", theme === "light" ? "text-brand-primary-400" : "text-text-placeholder dark:text-gray-500")}>
                    Light
                  </span>
                </button>
                <button
                  onClick={() => setTheme("dark")}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-1 py-2 px-2.5 rounded-[7px] transition-all",
                    theme === "dark"
                      ? "bg-white shadow-sm border border-black/[0.04] dark:bg-[#3a3a3a] dark:border-white/[0.1]"
                      : ""
                  )}
                >
                  <Moon className={cn("w-[18px] h-[18px]", theme === "dark" ? "text-brand-primary-400" : "text-text-placeholder dark:text-gray-500")} />
                  <span className={cn("text-[13px] leading-[18px]", theme === "dark" ? "text-brand-primary-400 font-[590]" : "text-text-placeholder dark:text-gray-500 font-normal")}>
                    Dark
                  </span>
                </button>
              </div>
            ) : (
              <div className="flex p-[2px] justify-center items-center rounded-[9px] bg-[rgba(118,118,128,0.10)] dark:bg-[rgba(118,118,128,0.20)]">
                <button className="flex-1 flex items-center justify-center gap-1 py-2 px-0.5 rounded-[7px]">
                  <Sun className="w-[18px] h-[18px] text-text-placeholder dark:text-gray-500" />
                  <span className="text-[13px] font-[590] leading-[18px] text-text-placeholder dark:text-gray-500">Light</span>
                </button>
                <button className="flex-1 flex items-center justify-center gap-1 py-2 px-2.5 rounded-[7px]">
                  <Moon className="w-[18px] h-[18px] text-text-placeholder dark:text-gray-500" />
                  <span className="text-[13px] leading-[18px] text-text-placeholder dark:text-gray-500 font-normal">Dark</span>
                </button>
              </div>
            )}
          </div>
        </nav>
      </aside>
    </>
  );
}
