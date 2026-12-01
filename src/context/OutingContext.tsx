import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  AnnouncementItem,
  GalleryItem,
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
  vybeMode: boolean;
  setVybeMode: (value: boolean) => void;
  toggleVybeMode: () => void;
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

const STORAGE_KEY = 'vybe_2026_outing_portal_state_v7';

const OutingContext = createContext<OutingContextValue | undefined>(undefined);

export const OutingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeModule, setActiveModule] = useState<ModuleId>('overview');
  const [role, setRole] = useState<UserRole>('employee');
  const [selectedTeamId, setSelectedTeamId] = useState<string>(INITIAL_TEAMS[0].id);

  // Global visual theme: defaults to VYBE Mode ON (true) per user request
  const [vybeMode, setVybeMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.vybeMode === 'boolean') return parsed.vybeMode;
      }
    } catch {
      // ignore storage errors
    }
    return true;
  });

  const [teams, setTeams] = useState<Team[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.teams) return parsed.teams;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_TEAMS;
  });

  const [members, setMembers] = useState<TeamMember[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.members) return parsed.members;
      }
    } catch {
      // ignore
    }
    return INITIAL_MEMBERS;
  });

  const [schedule, setSchedule] = useState<ScheduleActivity[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.schedule) return parsed.schedule;
      }
    } catch {
      // ignore
    }
    return INITIAL_SCHEDULE;
  });

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.bookmarkedIds) return parsed.bookmarkedIds;
      }
    } catch {
      // ignore
    }
    return ['act-103', 'act-202', 'act-205'];
  });

  const [scoreRecords, setScoreRecords] = useState<ScoreRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.scoreRecords) return parsed.scoreRecords;
      }
    } catch {
      // ignore
    }
    return INITIAL_SCORE_RECORDS;
  });

  const [gallery, setGallery] = useState<GalleryItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.gallery) return parsed.gallery;
      }
    } catch {
      // ignore
    }
    return INITIAL_GALLERY;
  });

  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.announcements) return parsed.announcements;
      }
    } catch {
      // ignore
    }
    return INITIAL_ANNOUNCEMENTS;
  });

  const [checkedPackingIds, setCheckedPackingIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.checkedPackingIds) return parsed.checkedPackingIds;
      }
    } catch {
      // ignore
    }
    return ['pack-1', 'pack-2'];
  });

  // Sync global theme attribute on document root for seamless CSS variable transitions
  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      vybeMode ? 'vybe' : 'work'
    );
  }, [vybeMode]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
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

    computed.sort((a, b) => b.totalPoints - a.totalPoints);
    return computed.map((item, idx) => ({
      ...item,
      rank: idx + 1,
    }));
  }, [teams, scoreRecords]);

  const toggleVybeMode = () => {
    setVybeMode((prev) => !prev);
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
    localStorage.removeItem(STORAGE_KEY);
    setVybeMode(true);
    setTeams(INITIAL_TEAMS);
    setMembers(INITIAL_MEMBERS);
    setSchedule(INITIAL_SCHEDULE);
    setBookmarkedIds(['act-103', 'act-202', 'act-205']);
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
