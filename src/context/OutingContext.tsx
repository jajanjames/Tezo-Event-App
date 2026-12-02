import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  AnnouncementItem,
  GalleryItem,
  InfoSubTab,
  ModuleId,
  RetreatDay,
  ScheduleActivity,
  ScoreRecord,
  Team,
  TeamMember,
  UserRole,
} from '../types/outing';
import {
  INITIAL_ANNOUNCEMENTS,
  INITIAL_GALLERY,
  INITIAL_MEMBERS,
  INITIAL_SCHEDULE,
  INITIAL_SCORE_RECORDS,
  INITIAL_TEAMS,
} from '../data/initialOutingData';

export interface RankedTeam extends Team {
  totalPoints: number;
  rank: number;
  recentDelta: number;
}

interface OutingContextValue {
  activeModule: ModuleId;
  setActiveModule: (module: ModuleId) => void;
  infoSubTab: InfoSubTab;
  setInfoSubTab: (tab: InfoSubTab) => void;
  vybeMode: boolean;
  setVybeMode: (value: boolean) => void;
  toggleVybeMode: (origin?: { x: number; y: number }) => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
  selectedTeamId: string;
  setSelectedTeamId: (teamId: string) => void;
  navigateToTeamRoster: (teamId: string) => void;

  teams: Team[];
  rankedTeams: RankedTeam[];
  members: TeamMember[];
  schedule: ScheduleActivity[];
  bookmarkedIds: string[];
  scoreRecords: ScoreRecord[];
  gallery: GalleryItem[];
  announcements: AnnouncementItem[];
  checkedPackingIds: string[];

  toggleBookmarkActivity: (id: string) => void;
  toggleHappeningNow: (id: string) => void;
  addScheduleActivity: (activity: Omit<ScheduleActivity, 'id'>) => void;
  addTeamMember: (member: Omit<TeamMember, 'id'>) => void;
  awardTeamPoints: (payload: {
    teamId: string;
    activityName: string;
    day: RetreatDay;
    points: number;
    note: string;
    awardedBy: string;
  }) => void;
  addGalleryItem: (item: Omit<GalleryItem, 'id' | 'likes' | 'timestamp'>) => void;
  toggleLikeGalleryItem: (id: string) => void;
  addAnnouncement: (
    item: Omit<AnnouncementItem, 'id' | 'timestamp' | 'isRead'>
  ) => void;
  togglePinAnnouncement: (id: string) => void;
  markAnnouncementRead: (id: string) => void;
  markAllAnnouncementsRead: () => void;
  togglePackingItem: (id: string) => void;
  updateTeamName: (teamId: string, newName: string) => void;
  resetAllData: () => void;
}

const STORAGE_KEY = 'vybe_2026_outing_portal_state_v15';
const DATA_VERSION = 'vybe-game-plan-2026-12-12-r2';
const DEFAULT_BOOKMARK_IDS = ['act-104', 'act-109', 'act-202'];
const LEGACY_STORAGE_KEYS = [
  'vybe_2026_outing_portal_state_v7',
  'vybe_2026_outing_portal_state_v8',
  'vybe_2026_outing_portal_state_v9',
  'vybe_2026_outing_portal_state_v10',
  'vybe_2026_outing_portal_state_v11',
  'vybe_2026_outing_portal_state_v12',
  'vybe_2026_outing_portal_state_v13',
  'vybe_2026_outing_portal_state_v14',
];

function readSavedState(): Record<string, unknown> | null {
  if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') {
    return null;
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return null;
    const parsed = JSON.parse(saved);
    if (!parsed || parsed.dataVersion !== DATA_VERSION) return null;
    return parsed;
  } catch {
    return null;
  }
}

const OutingContext = createContext<OutingContextValue | undefined>(undefined);

export const OutingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeModuleState, setActiveModuleState] = useState<ModuleId>('overview');
  const [infoSubTab, setInfoSubTab] = useState<InfoSubTab>('all');
  const [role, setRole] = useState<UserRole>('employee');
  const [selectedTeamId, setSelectedTeamId] = useState<string>(INITIAL_TEAMS[0].id);

  const setActiveModule = (module: ModuleId) => {
    if (module === 'announcements') {
      setInfoSubTab('updates');
      setActiveModuleState('info');
      return;
    }
    if (module === 'destination') {
      setInfoSubTab('venue');
      setActiveModuleState('info');
      return;
    }
    if (module === 'theme') {
      setInfoSubTab('theme');
      setActiveModuleState('info');
      return;
    }
    if (module === 'info') {
      setInfoSubTab('all');
    }
    setActiveModuleState(module);
  };

  const activeModule = activeModuleState;

  // Global visual theme: defaults to VYBE Mode ON (true) per user request
  const [vybeMode, setVybeMode] = useState<boolean>(() => {
    const parsed = readSavedState();
    if (parsed && typeof parsed.vybeMode === 'boolean') return parsed.vybeMode;
    return true;
  });

  const [teams, setTeams] = useState<Team[]>(() => {
    const parsed = readSavedState();
    if (
      parsed &&
      Array.isArray(parsed.teams) &&
      parsed.teams.length === INITIAL_TEAMS.length
    ) {
      return parsed.teams as Team[];
    }
    return INITIAL_TEAMS;
  });

  const [members, setMembers] = useState<TeamMember[]>(() => {
    const parsed = readSavedState();
    if (parsed && Array.isArray(parsed.members)) {
      return parsed.members as TeamMember[];
    }
    return INITIAL_MEMBERS;
  });

  const [schedule, setSchedule] = useState<ScheduleActivity[]>(() => {
    const parsed = readSavedState();
    if (parsed && Array.isArray(parsed.schedule)) {
      return parsed.schedule as ScheduleActivity[];
    }
    return INITIAL_SCHEDULE;
  });

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    const parsed = readSavedState();
    if (parsed && Array.isArray(parsed.bookmarkedIds)) {
      return parsed.bookmarkedIds as string[];
    }
    return DEFAULT_BOOKMARK_IDS;
  });

  const [scoreRecords, setScoreRecords] = useState<ScoreRecord[]>(() => {
    const parsed = readSavedState();
    if (parsed && Array.isArray(parsed.scoreRecords)) {
      return parsed.scoreRecords as ScoreRecord[];
    }
    return INITIAL_SCORE_RECORDS;
  });

  const [gallery, setGallery] = useState<GalleryItem[]>(() => {
    const parsed = readSavedState();
    if (parsed && Array.isArray(parsed.gallery)) {
      return parsed.gallery as GalleryItem[];
    }
    return INITIAL_GALLERY;
  });

  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(() => {
    const parsed = readSavedState();
    if (parsed && Array.isArray(parsed.announcements)) {
      return parsed.announcements as AnnouncementItem[];
    }
    return INITIAL_ANNOUNCEMENTS;
  });

  const [checkedPackingIds, setCheckedPackingIds] = useState<string[]>(() => {
    const parsed = readSavedState();
    if (parsed && Array.isArray(parsed.checkedPackingIds)) {
      return parsed.checkedPackingIds as string[];
    }
    return ['pack-1', 'pack-2'];
  });

  const expectedFirstSession = INITIAL_SCHEDULE[0];
  const hasStaleSchedule =
    !expectedFirstSession ||
    !schedule.some(
      (act) =>
        act.id === expectedFirstSession.id &&
        act.dateLabel === expectedFirstSession.dateLabel &&
        act.title === expectedFirstSession.title &&
        act.startTime === expectedFirstSession.startTime
    ) ||
    schedule.some(
      (act) =>
        (act.day as string) === 'Day 3' ||
        act.dateLabel.includes('Dec 04')
    );

  const hasStaleAnnouncements = !announcements.some(
    (a) => a.id === 'ann-2' && a.title === INITIAL_ANNOUNCEMENTS[1]?.title
  );

  // Clear legacy storage keys and recover automatically if React Fast Refresh preserved stale state
  useEffect(() => {
    try {
      LEGACY_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
    } catch {
      // ignore storage errors
    }

    const expectedT1Captain = INITIAL_MEMBERS.find(
      (m) => m.teamId === 'team-01' && m.isCaptain
    );
    const currentT1Captain = members.find(
      (m) => m.teamId === 'team-01' && m.isCaptain
    );
    const hasStaleRoster =
      teams.length !== INITIAL_TEAMS.length ||
      !teams.every(
        (t, idx) => t.id === INITIAL_TEAMS[idx]?.id && Boolean(t.gradientFrom)
      ) ||
      !currentT1Captain ||
      currentT1Captain.name !== expectedT1Captain?.name ||
      !members.some((m) => m.teamId === 'team-03' && m.name === 'Jajan James');

    if (hasStaleRoster) {
      setTeams(INITIAL_TEAMS);
      setMembers(INITIAL_MEMBERS);
      setScoreRecords(INITIAL_SCORE_RECORDS);
      setGallery(INITIAL_GALLERY);
      setSelectedTeamId(INITIAL_TEAMS[0].id);
    } else if (!teams.some((t) => t.id === selectedTeamId)) {
      setSelectedTeamId(INITIAL_TEAMS[0].id);
    }

    if (hasStaleSchedule) {
      setSchedule(INITIAL_SCHEDULE);
      setBookmarkedIds(DEFAULT_BOOKMARK_IDS);
    }

    if (hasStaleAnnouncements) {
      setAnnouncements(INITIAL_ANNOUNCEMENTS);
    }
  }, [teams, members, selectedTeamId, hasStaleSchedule, hasStaleAnnouncements]);

  // Sync global theme attribute on document root for seamless CSS variable transitions
  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      vybeMode ? 'vybe' : 'work'
    );
  }, [vybeMode]);

  useEffect(() => {
    if (hasStaleSchedule || hasStaleAnnouncements) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          dataVersion: DATA_VERSION,
          vybeMode,
          teams,
          members,
          schedule,
          bookmarkedIds,
          scoreRecords,
          gallery,
          announcements,
          checkedPackingIds,
        })
      );
    } catch {
      // ignore quota errors
    }
  }, [
    hasStaleSchedule,
    hasStaleAnnouncements,
    vybeMode,
    teams,
    members,
    schedule,
    bookmarkedIds,
    scoreRecords,
    gallery,
    announcements,
    checkedPackingIds,
  ]);

  const rankedTeams: RankedTeam[] = useMemo(() => {
    const computed = teams.map((team) => {
      const logsForTeam = scoreRecords.filter((r) => r.teamId === team.id);
      const loggedPoints = logsForTeam.reduce((acc, r) => acc + r.points, 0);
      const recentDelta = logsForTeam.length > 0 ? logsForTeam[0].points : 0;
      return {
        ...team,
        totalPoints: team.basePoints + loggedPoints,
        recentDelta,
        rank: 1,
      };
    });

    computed.sort(
      (a, b) =>
        b.totalPoints - a.totalPoints ||
        b.winsCount - a.winsCount ||
        a.code.localeCompare(b.code)
    );
    return computed.map((item, idx) => ({
      ...item,
      rank: idx + 1,
    }));
  }, [teams, scoreRecords]);

  const toggleVybeMode = (origin?: { x: number; y: number }) => {
    const nextValue = !vybeMode;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const docWithTransition = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!docWithTransition.startViewTransition || prefersReducedMotion) {
      setVybeMode(nextValue);
      return;
    }

    const x =
      origin && (origin.x > 0 || origin.y > 0)
        ? origin.x
        : window.innerWidth / 2;
    const y =
      origin && (origin.x > 0 || origin.y > 0)
        ? origin.y
        : Math.min(220, window.innerHeight / 3);
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = docWithTransition.startViewTransition(() => {
      flushSync(() => {
        setVybeMode(nextValue);
        document.documentElement.setAttribute(
          'data-theme',
          nextValue ? 'vybe' : 'work'
        );
      });
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 620,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {
        // ignore aborted transitions
      });
  };

  const navigateToTeamRoster = (teamId: string) => {
    setSelectedTeamId(teamId);
    setActiveModule('teams');
  };

  const toggleBookmarkActivity = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleHappeningNow = (id: string) => {
    setSchedule((prev) =>
      prev.map((act) => ({
        ...act,
        isHappeningNow: act.id === id ? !act.isHappeningNow : false,
      }))
    );
  };

  const addScheduleActivity = (activity: Omit<ScheduleActivity, 'id'>) => {
    const newItem: ScheduleActivity = {
      ...activity,
      id: `act-${Date.now()}`,
    };
    setSchedule((prev) => [...prev, newItem]);
  };

  const addTeamMember = (member: Omit<TeamMember, 'id'>) => {
    const newMember: TeamMember = {
      ...member,
      id: `mem-${Date.now()}`,
    };
    setMembers((prev) => [...prev, newMember]);
  };

  const awardTeamPoints = (payload: {
    teamId: string;
    activityName: string;
    day: RetreatDay;
    points: number;
    note: string;
    awardedBy: string;
  }) => {
    if (
      !Number.isFinite(payload.points) ||
      !teams.some((t) => t.id === payload.teamId)
    ) {
      return;
    }
    const newRecord: ScoreRecord = {
      id: `scr-${Date.now()}`,
      teamId: payload.teamId,
      activityName: payload.activityName,
      day: payload.day,
      points: payload.points,
      note: payload.note,
      awardedBy: payload.awardedBy || 'Organizer Console',
      timestamp: 'Just now',
    };
    setScoreRecords((prev) => [newRecord, ...prev]);
    if (payload.points >= 100) {
      setTeams((prev) =>
        prev.map((t) =>
          t.id === payload.teamId ? { ...t, winsCount: t.winsCount + 1 } : t
        )
      );
    }
  };

  const addGalleryItem = (item: Omit<GalleryItem, 'id' | 'likes' | 'timestamp'>) => {
    const newItem: GalleryItem = {
      ...item,
      id: `gal-${Date.now()}`,
      likes: 1,
      isLiked: true,
      timestamp: 'Just now',
    };
    setGallery((prev) => [newItem, ...prev]);
  };

  const toggleLikeGalleryItem = (id: string) => {
    setGallery((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextLiked = !item.isLiked;
        return {
          ...item,
          isLiked: nextLiked,
          likes: nextLiked ? item.likes + 1 : Math.max(0, item.likes - 1),
        };
      })
    );
  };

  const addAnnouncement = (
    item: Omit<AnnouncementItem, 'id' | 'timestamp' | 'isRead'>
  ) => {
    const newAnn: AnnouncementItem = {
      ...item,
      id: `ann-${Date.now()}`,
      timestamp: 'Just now',
      isRead: false,
    };
    setAnnouncements((prev) => [newAnn, ...prev]);
  };

  const togglePinAnnouncement = (id: string) => {
    setAnnouncements((prev) =>
      prev.map((ann) => (ann.id === id ? { ...ann, isPinned: !ann.isPinned } : ann))
    );
  };

  const markAnnouncementRead = (id: string) => {
    setAnnouncements((prev) =>
      prev.map((ann) => (ann.id === id ? { ...ann, isRead: true } : ann))
    );
  };

  const markAllAnnouncementsRead = () => {
    setAnnouncements((prev) => prev.map((ann) => ({ ...ann, isRead: true })));
  };

  const togglePackingItem = (id: string) => {
    setCheckedPackingIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const updateTeamName = (teamId: string, newName: string) => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    setTeams((prev) =>
      prev.map((team) =>
        team.id === teamId ? { ...team, name: trimmed } : team
      )
    );
  };

  const resetAllData = () => {
    if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    setVybeMode(true);
    setSelectedTeamId(INITIAL_TEAMS[0].id);
    setTeams(INITIAL_TEAMS);
    setMembers(INITIAL_MEMBERS);
    setSchedule(INITIAL_SCHEDULE);
    setBookmarkedIds(DEFAULT_BOOKMARK_IDS);
    setScoreRecords(INITIAL_SCORE_RECORDS);
    setGallery(INITIAL_GALLERY);
    setAnnouncements(INITIAL_ANNOUNCEMENTS);
    setCheckedPackingIds(['pack-1', 'pack-2']);
  };

  return (
    <OutingContext.Provider
      value={{
        activeModule,
        setActiveModule,
        infoSubTab,
        setInfoSubTab,
        vybeMode,
        setVybeMode,
        toggleVybeMode,
        role,
        setRole,
        selectedTeamId,
        setSelectedTeamId,
        navigateToTeamRoster,
        teams,
        rankedTeams,
        members,
        schedule,
        bookmarkedIds,
        scoreRecords,
        gallery,
        announcements,
        checkedPackingIds,
        toggleBookmarkActivity,
        toggleHappeningNow,
        addScheduleActivity,
        addTeamMember,
        awardTeamPoints,
        addGalleryItem,
        toggleLikeGalleryItem,
        addAnnouncement,
        togglePinAnnouncement,
        markAnnouncementRead,
        markAllAnnouncementsRead,
        togglePackingItem,
        updateTeamName,
        resetAllData,
      }}
    >
      {children}
    </OutingContext.Provider>
  );
};

export const useOuting = (): OutingContextValue => {
  const ctx = useContext(OutingContext);
  if (!ctx) {
    throw new Error('useOuting must be used inside an OutingProvider');
  }
  return ctx;
};
