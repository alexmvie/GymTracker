/**
 * User model representing a user in the GymTracker app
 * Based on Firestore users collection schema
 */

export interface UserPreferences {
  units: 'metric' | 'imperial';
  defaultRestTime: number; // seconds
  defaultWorkTime: number; // seconds
  notifications: boolean;
}

export interface UserStats {
  totalWorkouts: number;
  currentStreak: number;
  lastWorkoutDate: Date | null;
}

export interface User {
  id: string;
  email: string;
  name: string;
  familyId?: string;
  partnerId?: string;
  preferences: UserPreferences;
  stats: UserStats;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Default user preferences for new users
 */
export const DEFAULT_USER_PREFERENCES: UserPreferences = {
  units: 'metric',
  defaultRestTime: 10,
  defaultWorkTime: 20,
  notifications: true,
};

/**
 * Initial user stats for new users
 */
export const INITIAL_USER_STATS: UserStats = {
  totalWorkouts: 0,
  currentStreak: 0,
  lastWorkoutDate: null,
};
