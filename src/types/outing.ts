export type ModuleId =
  | 'overview'
  | 'info'
  | 'theme'
  | 'destination'
  | 'schedule'
  | 'teams'
  | 'captains'
  | 'leaderboard'
  | 'gallery'
  | 'announcements';

export type InfoSubTab = 'all' | 'updates' | 'venue' | 'theme';

export type UserRole = 'employee' | 'organizer';

export type RetreatDay = 'Day 1' | 'Day 2' | 'Day 3';

export type ActivityCategory =
  | 'Competition'
  | 'Dining'
  | 'Leisure'
  | 'Keynote'
  | 'Logistics';

export interface ScheduleActivity {
  id: string;
  day: RetreatDay;
  dateLabel: string;
  startTime: string;
  endTime: string;
  title: string;
  location: string;
  category: ActivityCategory;
  description: string;
  pointsAvailable?: number;
  dressCode?: string;
  coordinator: string;
  isHappeningNow?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  employeeId?: string;
  role: string;
  department: string;
  location: string;
  teamId: string;
  isCaptain: boolean;
  bio: string;
  funTraits?: string[];
  specialty: string;
  eventsParticipating: string[];
  avatarUrl: string;
}

export interface Team {
  id: string;
  code: string;
  name: string;
  emoji: string;
  tagline: string;
  themeIdentity: string;
  element: string;
  manifesto: string;
  captainId: string;
  captainMessage: string;
  basePoints: number;
  winsCount: number;
  patternLabel: string;
  gradientFrom: string;
  gradientTo: string;
  accentHex: string;
  imageSrc?: string;
  strengths: {
    label: string;
    score: number;
  }[];
}

export interface ScoreRecord {
  id: string;
  teamId: string;
  activityName: string;
  day: RetreatDay;
  points: number;
  note: string;
  timestamp: string;
  awardedBy: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  type: 'photo' | 'video';
  day: RetreatDay;
  teamId: string | 'all';
  uploadedBy: string;
  department: string;
  timestamp: string;
  likes: number;
  isLiked?: boolean;
  aspectRatio: '16:9' | '4:3' | '1:1';
  wireframeSpec: string;
  imageSrc: string;
  duration?: string;
}

export type AnnouncementCategory = 'Urgent' | 'Schedule' | 'Logistics' | 'General';

export interface AnnouncementItem {
  id: string;
  title: string;
  message: string;
  category: AnnouncementCategory;
  timestamp: string;
  author: string;
  authorRole: string;
  isPinned: boolean;
  isRead: boolean;
  relatedModule?: ModuleId;
}

export interface FacilityZone {
  id: string;
  code: string;
  name: string;
  category: 'Grounds' | 'Accommodation' | 'Dining' | 'Arena' | 'Logistics';
  summary: string;
  capacity: string;
  operatingHours: string;
  highlights: string[];
  mapCoordinates: { x: number; y: number };
  wireframeLabel: string;
  imageSrc?: string;
}
