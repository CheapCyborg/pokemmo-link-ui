'use client';

import {
  getEVColorClasses,
  getIVColorClasses,
  getNatureLabelStyle,
  progressBarVariants,
  textColorVariants,
  TYPOGRAPHY_SCALE,
} from '@/utils/styles';
import { cn } from '@/utils/Helpers';
import { Group } from '@/components/common/Layout';

export const StatRow = ({
  label,
  stat,
  base,
  iv,
  ev,
  maxStat,
  color,
  natureEffect,
}: {
  label: string;
  stat: number;
  base?: number;
  iv?: number;
  ev?: number;
  maxStat: number;
  color: string;
  natureEffect?: number;
}) => {
  // Get nature label styling from centralized theme
  const { labelColor, sign: signText } = getNatureLabelStyle(natureEffect);
  const sign = signText ? <span className={`ml-0.5 ${labelColor}`}>{signText}</span> : null;

  // Calculate width for Base Stat (relative to maxStat)
  const baseWidth = base ? Math.min(100, (base / maxStat) * 100) : 0;
  // Calculate width for Total Stat
  const totalWidth = Math.min(100, (stat / maxStat) * 100);

  return (
    <Group align="center" className="h-6 text-xs">
      {/* Label */}
      <Group align="center" className={`w-8 font-mono font-bold ${labelColor}`}>
        {label}
        {sign}
      </Group>

      {/* Base Value */}
      <div className={cn('w-8 text-center font-mono', TYPOGRAPHY_SCALE['stat-label'], textColorVariants({ role: 'muted' }))}>
        {base || '-'}
      </div>

      {/* Bar (Visualizing Base Stat vs Total) */}
      <div className={cn('relative mx-2 grow', progressBarVariants({ type: 'stat' }))}>
        {/* Total Stat (Colored) - Background Layer */}
        <div
          className={`absolute top-0 left-0 h-full ${color}`}
          style={{ width: `${totalWidth}%` }}
        />

        {/* Base Stat (Dark Grey) - Overlay Layer */}
        {base !== undefined && (
          <div
            className="absolute top-0 left-0 h-full border-r border-white/20 bg-slate-400/80 dark:bg-slate-600/80"
            style={{ width: `${baseWidth}%` }}
          />
        )}
      </div>

      {/* Current Value */}
      <div className={cn('w-10 text-right font-bold', textColorVariants({ role: 'bodyStrong' }))}>
        {stat}
      </div>

      {/* IV */}
      <div className={cn('w-6 text-right font-mono', TYPOGRAPHY_SCALE['stat-label'])}>
        <span className={iv === 31 ? `font-bold ${getIVColorClasses(iv)}` : cn(textColorVariants({ role: 'muted' }))}>
          {iv ?? '-'}
        </span>
      </div>

      {/* EV */}
      <div className={cn('w-8 text-right font-mono', TYPOGRAPHY_SCALE['stat-label'])}>
        <span className={(ev ?? 0) > 0 ? `font-bold ${getEVColorClasses(ev)}` : getEVColorClasses(ev)}>
          {ev ?? '-'}
        </span>
      </div>
    </Group>
  );
};
