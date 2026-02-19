export type JourneyType = 'fertility' | 'prenatal' | 'postnatal';

export type MoodType = 'great' | 'good' | 'okay' | 'tired' | 'stressed';

export type SessionIntensity = 'gentle' | 'moderate' | 'active';

export type TrimesterType = 'first' | 'second' | 'third' | 'postpartum';

export interface YogaSession {
  id: string;
  title: string;
  description: string;
  duration: number;
  intensity: SessionIntensity;
  journey: JourneyType;
  trimester?: TrimesterType;
  thumbnail: string;
  instructor: string;
  tags: string[];
  isFavorited?: boolean;
}

export interface ScheduledClass {
  id: string;
  title: string;
  instructor: string;
  date: string;
  time: string;
  duration: number;
  isLive: boolean;
  spots?: number;
  journey: JourneyType;
}

export interface MoodEntry {
  id: string;
  date: string;
  mood: MoodType;
  journal?: string;
  flexibility: number;
  coreStrength: number;
  calmness: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  journey: JourneyType;
  trimester?: TrimesterType;
  weeklyGoal: number;
  streakDays: number;
  totalMinutes: number;
  daysLogged: number;
  subscription: 'free' | 'premium';
  notificationsEnabled: boolean;
  theme: 'light' | 'dark';
}

export interface CommunityGroup {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  journey: JourneyType;
  emoji: string;
}

export interface Expert {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviewCount: number;
  avatar: string;
  availableSlots: string[];
}

export interface NavigationParamList {
  Welcome: undefined;
  JourneySelection: undefined;
  MainTabs: undefined;
  SessionDetail: { session: YogaSession };
  BookConsultation: { expert: Expert };
}

export type TabParamList = {
  Home: undefined;
  Library: undefined;
  Schedule: undefined;
  Progress: undefined;
  Community: undefined;
  Profile: undefined;
};
