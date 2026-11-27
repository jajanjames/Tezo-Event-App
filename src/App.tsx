/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { OutingProvider, useOuting } from './context/OutingContext';
import { PortalLayout } from './components/PortalLayout';
import { OverviewModule } from './components/modules/OverviewModule';
import { ThemeRevealModule } from './components/modules/ThemeRevealModule';
import { DestinationModule } from './components/modules/DestinationModule';
import { ScheduleModule } from './components/modules/ScheduleModule';
import { TeamsModule } from './components/modules/TeamsModule';
import { LeaderboardModule } from './components/modules/LeaderboardModule';
import { GalleryModule } from './components/modules/GalleryModule';
import { AnnouncementsModule } from './components/modules/AnnouncementsModule';

const ActiveModuleRouter: React.FC = () => {
  const { activeModule } = useOuting();

  switch (activeModule) {
    case 'overview':
      return <OverviewModule />;
    case 'theme':
      return <ThemeRevealModule />;
    case 'destination':
      return <DestinationModule />;
    case 'schedule':
      return <ScheduleModule />;
    case 'teams':
    case 'captains':
      return <TeamsModule />;
    case 'leaderboard':
      return <LeaderboardModule />;
    case 'gallery':
      return <GalleryModule />;
    case 'announcements':
      return <AnnouncementsModule />;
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
