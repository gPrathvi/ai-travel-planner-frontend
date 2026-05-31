"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import useAuth from "../hooks/useAuth";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.push("/auth/login");
  };

  return (
    <nav className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-3 gap-3">

          <Link
            href="/dashboard"
            className="font-bold text-lg sm:text-xl text-indigo-600 dark:text-cyan-400 hover:text-indigo-700 transition text-center sm:text-left"
          >
            AI Travel Planner
          </Link>

          <div className="flex flex-wrap justify-center sm:justify-end items-center gap-2 sm:gap-4">

            <Link
              href="/dashboard"
              className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-indigo-600 transition"
            >
              Dashboard
            </Link>

            <Link
              href="/trips/new"
              className="btn-primary text-sm py-2 px-4"
            >
              New Trip
            </Link>

            <ThemeToggle />

            <span className="hidden lg:block text-sm text-slate-500 dark:text-slate-400 max-w-[180px] truncate">
              {user?.email}
            </span>

            <button
              onClick={handleLogout}
              className="btn-danger text-sm"
            >
              Logout
            </button>

          </div>

        </div>

      </div>
    </nav>
  );
}