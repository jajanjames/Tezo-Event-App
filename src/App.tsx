/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { OutingProvider, useOuting } from './context/OutingContext';
import { PortalLayout } from './components/PortalLayout';
import { OverviewModule } from './components/modules/OverviewModule';
import { EventInfoModule } from './components/modules/EventInfoModule';
import { ScheduleModule } from './components/modules/ScheduleModule';
import { TeamsModule } from './components/modules/TeamsModule';
import { LeaderboardModule } from './components/modules/LeaderboardModule';
import { GalleryModule } from './components/modules/GalleryModule';

const ActiveModuleRouter: React.FC = () => {
  const { activeModule } = useOuting();

  switch (activeModule) {
    case 'overview':
      return <OverviewModule />;
    case 'info':
    case 'theme':
    case 'destination':
    case 'announcements':
      return <EventInfoModule />;
    case 'schedule':
      return <ScheduleModule />;
    case 'teams':
    case 'captains':
      return <TeamsModule />;
    case 'leaderboard':
      return <LeaderboardModule />;
    case 'gallery':
      return <GalleryModule />;
    default:
      return <OverviewModule />;
  }
};

export default function App() {
  return (
    <OutingProvider>
      <PortalLayout>
        <ActiveModuleRouter />
      </PortalLayout>
    </OutingProvider>
  );
}
