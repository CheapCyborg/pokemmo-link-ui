'use client';

import { SignedIn, SignedOut, SignOutButton } from '@clerk/nextjs';
import { Box, LogOut, User } from 'lucide-react';
import Link from 'next/link';

import { ThemeToggle } from '@/components/shared/ThemeToggle';

export const AppHeader = () => {
  return (
    <header className="border-b border-gray-200 bg-white px-4 py-3 dark:border-gray-800 dark:bg-gray-950">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <SignedOut>
          <Link href="/" className="flex items-center space-x-3">
            <div className="rounded-lg bg-indigo-600 p-2 shadow-lg">
              <Box className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                PokeMMO Link
              </h1>
            </div>
          </Link>
        </SignedOut>

        <SignedIn>
          <Link href="/dashboard" className="flex items-center space-x-3">
            <div className="rounded-lg bg-indigo-600 p-2 shadow-lg">
              <Box className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                PokeMMO Link
              </h1>
            </div>
          </Link>
        </SignedIn>

        <div className="flex items-center gap-6">
          <SignedIn>
            <nav className="flex items-center gap-6 text-sm font-medium">
              <Link
                href="/dashboard"
                className="text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
              >
                Dashboard
              </Link>
            </nav>
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-800" />
            <Link
              href="/user-profile"
              className="rounded-full p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              <User size={20} />
            </Link>

            <SignOutButton>
              <button
                className="rounded-full p-2 text-slate-600 hover:bg-red-50 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-900/20 dark:hover:text-red-400"
                type="button"
              >
                <LogOut size={20} />
              </button>
            </SignOutButton>

            <div className="mx-1 h-6 w-px bg-slate-200 dark:bg-slate-700" />
          </SignedIn>

          <SignedOut>
            <Link
              href="/sign-in"
              className="rounded-full px-3 py-1 text-sm font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Sign in
            </Link>
          </SignedOut>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};
