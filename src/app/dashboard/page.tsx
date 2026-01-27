'use client';

import { useQueryClient } from '@tanstack/react-query';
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

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: ['pokemon'] });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="mx-auto max-w-[1700px] py-6 sm:px-6 ">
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

            {/* Conditional View Rendering */}
            {activeTab === 'party' && <PartyView />}
            {activeTab === 'daycare' && <DaycareView />}
            {activeTab === 'pc' && <PcBoxView />}
          </div>
        </div>
      </div>
    </div>
  );
}
