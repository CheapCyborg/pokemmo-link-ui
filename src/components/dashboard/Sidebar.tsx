'use client';

import { TYPOGRAPHY_SCALE } from '@/utils/styles';
import {
  Box,
  Clipboard,
  Database,
  LayoutGrid,
  User,
  Users,
} from 'lucide-react';
import type { DashboardTab } from '@/utils/constants';
import { FriendCard } from './FriendCard';

type SidebarProps = {
  playerName: string;
  userProfileId: string;
  activeTab: DashboardTab;
  setActiveTab: (tab: DashboardTab) => void;
};

export const Sidebar = ({
  playerName,
  userProfileId,
  activeTab,
  setActiveTab,
}: SidebarProps) => {
  const friends = [
    { name: 'GymLeaderMisty', teamCount: 6, lastSeen: '5m ago' },
    { name: 'Red', teamCount: 6, lastSeen: '1h ago' },
    { name: 'YoungsterJoey', teamCount: 1, lastSeen: '2d ago' },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:shadow-slate-950/50">
        <div className="mb-4 flex flex-col items-center text-center">
          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
            <User size={32} />
          </div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            {playerName}
          </h2>
          <p className={`mt-1 ${TYPOGRAPHY_SCALE['stat-label']} font-bold tracking-widest text-slate-400 uppercase`}>
            ID:
            {' '}
            {userProfileId.slice(0, 6)}
            ...
          </p>
        </div>

        <button
          type="button"
          className="flex w-full cursor-pointer items-center justify-between rounded-lg border border-slate-100 bg-slate-50 p-3 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
          onClick={() => navigator.clipboard.writeText(userProfileId)}
        >
          <span className="text-xs font-medium text-muted-foreground">
            Copy Share Link
          </span>
          <Clipboard
            size={14}
            className="text-indigo-500 dark:text-indigo-400"
          />
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:shadow-slate-950/50">
        <button
          onClick={() => setActiveTab('party')}
          className={[
            'relative w-full px-4 py-3 text-left font-bold text-xs flex items-center transition-colors cursor-pointer',
            'rounded-t-xl',
            activeTab === 'party'
              ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-indigo-600 dark:before:bg-indigo-400 before:rounded-tl-xl'
              : 'text-gray-600 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800',
          ].join(' ')}
        >
          <LayoutGrid size={16} className="mr-3" />
          {' '}
          Active Party
        </button>

        <button
          onClick={() => setActiveTab('daycare')}
          className={[
            'relative w-full px-4 py-3 text-left font-bold text-xs flex items-center transition-colors cursor-pointer',
            'border-t border-slate-100 dark:border-slate-700',
            activeTab === 'daycare'
              ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-indigo-600 dark:before:bg-indigo-400'
              : 'text-gray-600 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800',
          ].join(' ')}
        >
          <Database size={16} className="mr-3" />
          {' '}
          Daycare
        </button>

        <button
          onClick={() => setActiveTab('pc')}
          className={[
            'relative w-full px-4 py-3 text-left font-bold text-xs flex items-center transition-colors cursor-pointer',
            'rounded-b-xl border-t border-slate-100 dark:border-slate-700',
            activeTab === 'pc'
              ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-indigo-600 dark:before:bg-indigo-400 before:rounded-bl-xl'
              : 'text-gray-600 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800',
          ].join(' ')}
        >
          <Box size={16} className="mr-3" />
          {' '}
          PC Boxes
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:shadow-slate-950/50">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="flex items-center text-sm font-bold text-slate-700 dark:text-slate-200">
            <Users
              size={16}
              className="mr-2 text-indigo-500 dark:text-indigo-400"
            />
            {' '}
            Friends
          </h3>
          <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[9px] font-bold text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
            3 Online
          </span>
        </div>
        <div className="space-y-2">
          {friends.map((friend, i) => (
            <FriendCard
              // biome-ignore lint/suspicious/noArrayIndexKey: Static list
              key={i}
              name={friend.name}
              teamCount={friend.teamCount}
              lastSeen={friend.lastSeen}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
