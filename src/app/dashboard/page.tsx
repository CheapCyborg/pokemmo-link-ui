'use client';

import { useQueryClient } from '@tanstack/react-query';
import { CreditCard, Grid3x3, LayoutGrid } from 'lucide-react';
import { useState } from 'react';

import { ControlsBar } from '@/components/dashboard/ControlsBar';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { DaycareView } from '@/components/dashboard/views/DaycareView';
import { PartyView } from '@/components/dashboard/views/PartyView';
import { PcBoxView } from '@/components/dashboard/views/PcBoxView';
import { useViewer } from '@/contexts/viewer';
import type { DashboardTab } from '@/utils/constants';

export default function DashboardPage() {
  const { viewingUserId, viewingUserDisplayName } = useViewer();
  const queryClient = useQueryClient();

  const [activeTab, setActiveTab] = useState<DashboardTab>('party');
  const [viewMode, setViewMode] = useState<'normal' | 'compact' | 'dense'>('normal');

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: ['pokemon'] });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">
        <ControlsBar
          isLive={true}
          status="Live"
          onFileUpload={() => {}}
          onRefresh={handleRefresh}
        />

        <div className="mt-6 flex min-h-[80vh] flex-col gap-6 lg:flex-row">
          {/* Sidebar */}
          <div className="w-full shrink-0 lg:w-64">
            <Sidebar
              playerName={viewingUserDisplayName}
              userProfileId={viewingUserId}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />
          </div>

          {/* Wrapper for Main Content */}
          <div className="min-w-0 flex-1">
            {/* View Controls (Only visible for PC box) */}
            {activeTab === 'pc' && (
              <div className="mb-4 flex justify-end">
                <div className="flex items-center rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() => setViewMode('normal')}
                    className={`rounded-md p-1 transition-colors ${
                      viewMode === 'normal'
                        ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-400'
                        : 'text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300'
                    }`}
                    title="Normal View"
                  >
                    <LayoutGrid size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('dense')}
                    className={`rounded-md p-1 transition-colors ${
                      viewMode === 'dense'
                        ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-400'
                        : 'text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300'
                    }`}
                    title="Dense View"
                  >
                    <CreditCard size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('compact')}
                    className={`rounded-md p-1 transition-colors ${
                      viewMode === 'compact'
                        ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-400'
                        : 'text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300'
                    }`}
                    title="Compact View"
                  >
                    <Grid3x3 size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* Conditional View Rendering */}
            {activeTab === 'party' && <PartyView />}
            {activeTab === 'daycare' && <DaycareView />}
            {activeTab === 'pc' && <PcBoxView viewMode={viewMode} />}
          </div>
        </div>
      </div>
    </div>
  );
}
