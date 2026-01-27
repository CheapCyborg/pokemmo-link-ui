'use client';

import { Database, RefreshCw } from 'lucide-react';
import React from 'react';

type ControlsBarProps = {
  isLive: boolean;
  status: string;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRefresh: () => void;
};

export const ControlsBar = ({
  isLive,
  status,
  onFileUpload,
  onRefresh,
}: ControlsBarProps) => {
  return (
    <div className="mb-6 flex flex-col items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row dark:border-slate-700 dark:bg-slate-900">
      <div>
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
          Dashboard
        </h2>
        <p className="text-sm text-muted-foreground">
          Manage your Pokemon party and boxes
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <div
          className={`flex items-center rounded-full border px-3 py-1 text-xs font-bold ${
            isLive
              ? 'border-green-300 bg-green-100 text-green-700 dark:border-green-800 dark:bg-green-900/30 dark:text-green-400'
              : 'border-gray-300 bg-gray-200 text-gray-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
          }`}
        >
          <div
            className={`mr-2 h-2 w-2 rounded-full ${
              isLive ? 'animate-pulse bg-green-500' : 'bg-gray-400'
            }`}
          />
          {status}
        </div>

        <button
          onClick={onRefresh}
          className="cursor-pointer rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
          title="Refresh Data"
        >
          <RefreshCw size={16} />
        </button>

        <label className="flex cursor-pointer items-center rounded-full border border-indigo-200 bg-white px-3 py-1 text-xs font-bold text-indigo-600 transition hover:bg-indigo-50 dark:border-indigo-900 dark:bg-indigo-800 dark:text-indigo-400 dark:hover:bg-slate-700">
          <Database size={14} className="mr-2" />
          Load Dump
          <input
            type="file"
            className="hidden"
            accept=".json"
            onChange={onFileUpload}
          />
        </label>
      </div>
    </div>
  );
};
