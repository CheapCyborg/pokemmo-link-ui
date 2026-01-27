import { User } from 'lucide-react';

type FriendCardProps = {
  name: string;
  teamCount: number;
  lastSeen: string;
};

export const FriendCard = ({ name, teamCount, lastSeen }: FriendCardProps) => (
  <div className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50 p-2 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/50 dark:hover:bg-slate-800">
    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400">
      <User size={16} />
    </div>
    <div className="min-w-0 flex-1">
      <p className="truncate text-sm font-medium text-slate-700 dark:text-slate-200">
        {name}
      </p>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        {teamCount}
        {' '}
        Pokemon •
        {' '}
        {lastSeen}
      </p>
    </div>
  </div>
);
