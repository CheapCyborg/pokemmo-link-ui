'use client';

import { SignedIn, SignedOut } from '@clerk/nextjs';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 py-12 dark:from-slate-950 dark:to-slate-900">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <div className="mb-8">
          <h1 className="mb-4 text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            PokeMMO Link
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            Real-time companion dashboard for your PokeMMO adventure
          </p>
        </div>

        <div className="mb-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
              Live Party Tracking
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              View your active party Pokemon in real-time with stats and moves
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
              Daycare Management
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Monitor your daycare Pokemon and breeding progress
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
              PC Box Viewer
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Browse and organize your PC boxes with multiple view modes
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <SignedOut>
            <Link
              href="/sign-in"
              className="rounded-lg bg-indigo-600 px-8 py-3 text-lg font-semibold text-white shadow-lg transition-colors hover:bg-indigo-700"
            >
              Get Started
            </Link>
          </SignedOut>

          <SignedIn>
            <Link
              href="/dashboard"
              className="rounded-lg bg-indigo-600 px-8 py-3 text-lg font-semibold text-white shadow-lg transition-colors hover:bg-indigo-700"
            >
              Go to Dashboard
            </Link>
          </SignedIn>
        </div>
      </div>
    </div>
  );
}
