/**
 * Workout type settings for different training methods
 * Based on plan-1.1.md
 */

export type WorkoutType = 'tabata' | 'hiit' | 'sets' | 'pyramid' | 'diamond' | 'amrap' | 'emom' | 'timed';

export type AssignedTo = 'user' | 'partner' | 'both';

export type PyramidDirection = 'ascending' | 'descending';

export type RepsType = 'fixed' | 'range';

/**
 * ⏱️ TABATA - Classic 20s/10s intervals
 */
export interface TabataSettings {
  workTime: number; // seconds (typically 20)
  restTime: number; // seconds (typically 10)
  rounds: number; // (typically 8)
  restBetweenExercises?: number; // seconds
}

/**
 * 🔥 HIIT - Flexible high-intensity intervals
 */
export interface HiitSettings {
  workTime: number; // seconds (e.g., 30, 40, 45)
  restTime: number; // seconds (e.g., 15, 20, 30)
  rounds: number; // (e.g., 6, 10, 12)
  restBetweenExercises?: number; // seconds
}

/**
 * 💪 SETS - Traditional strength training
 */
export interface SetsSettings {
  sets: number; // (e.g., 3, 4, 5)
  reps: number; // (e.g., 10, 15)
  restBetweenSets: number; // seconds (e.g., 60, 90)
  targetWeight?: number; // kg or lbs
  repsType: RepsType; // 'fixed' or 'range'
  repsMin?: number; // for range type
  repsMax?: number; // for range type
}

/**
 * 📈 PYRAMID - Ascending or descending weight/reps
 */
export interface PyramidSettings {
  direction: PyramidDirection;
  sets: number; // total sets (e.g., 5)
  startWeight: number; // kg/lbs
  weightIncrement: number; // increase per set (e.g., 5kg)
  startReps: number; // (e.g., 12)
  repsDecrement: number; // decrease per set (e.g., 2)
  restBetweenSets: number; // seconds
}

/**
 * 💎 DIAMOND - Up-down pyramid (Alex's method!)
 */
export interface DiamondSettings {
  sets: number; // total sets (must be odd, e.g., 5, 7, 9)
  startWeight: number; // heaviest weight (e.g., 80kg)
  endWeight: number; // lightest weight at middle (e.g., 60kg)
  weightDecrement: number; // decrease going down (e.g., 5kg)
  startReps: number; // fewest reps at start (e.g., 6)
  peakReps: number; // most reps at middle (e.g., 15)
  restBetweenSets: number; // seconds
}

/**
 * 🏃 AMRAP - As Many Reps As Possible
 */
export interface AmrapSettings {
  duration: number; // seconds
  targetReps?: number; // optional goal
}

/**
 * ⏰ EMOM - Every Minute On the Minute
 */
export interface EmomSettings {
  rounds: number; // how many minutes
  repsPerRound: number;
  targetWeight?: number;
}

/**
 * ⏳ TIMED - Hold exercises (plank, wall sit, etc.)
 */
export interface TimedSettings {
  duration: number; // seconds
  sets: number;
  restBetweenSets: number;
}

/**
 * Default settings for each workout type
 */
export const DEFAULT_TABATA_SETTINGS: TabataSettings = {
  workTime: 20,
  restTime: 10,
  rounds: 8,
  restBetweenExercises: 60,
};

export const DEFAULT_HIIT_SETTINGS: HiitSettings = {
  workTime: 40,
  restTime: 20,
  rounds: 6,
  restBetweenExercises: 90,
};

export const DEFAULT_SETS_SETTINGS: SetsSettings = {
  sets: 3,
  reps: 10,
  restBetweenSets: 60,
  repsType: 'fixed',
};

export const DEFAULT_PYRAMID_SETTINGS: PyramidSettings = {
  direction: 'ascending',
  sets: 5,
  startWeight: 60,
  weightIncrement: 5,
  startReps: 12,
  repsDecrement: 2,
  restBetweenSets: 90,
};

export const DEFAULT_DIAMOND_SETTINGS: DiamondSettings = {
  sets: 7,
  startWeight: 80,
  endWeight: 60,
  weightDecrement: 5,
  startReps: 6,
  peakReps: 15,
  restBetweenSets: 90,
};

export const DEFAULT_AMRAP_SETTINGS: AmrapSettings = {
  duration: 120,
};

export const DEFAULT_EMOM_SETTINGS: EmomSettings = {
  rounds: 10,
  repsPerRound: 10,
};

export const DEFAULT_TIMED_SETTINGS: TimedSettings = {
  duration: 60,
  sets: 3,
  restBetweenSets: 30,
};

/**
 * Helper to get default settings for a workout type
 */
export const getDefaultSettings = (workoutType: WorkoutType): any => {
  switch (workoutType) {
    case 'tabata':
      return DEFAULT_TABATA_SETTINGS;
    case 'hiit':
      return DEFAULT_HIIT_SETTINGS;
    case 'sets':
      return DEFAULT_SETS_SETTINGS;
    case 'pyramid':
      return DEFAULT_PYRAMID_SETTINGS;
    case 'diamond':
      return DEFAULT_DIAMOND_SETTINGS;
    case 'amrap':
      return DEFAULT_AMRAP_SETTINGS;
    case 'emom':
      return DEFAULT_EMOM_SETTINGS;
    case 'timed':
      return DEFAULT_TIMED_SETTINGS;
    default:
      return DEFAULT_SETS_SETTINGS;
  }
};

/**
 * Helper to calculate estimated duration for a workout type
 */
export const calculateWorkoutDuration = (
  workoutType: WorkoutType,
  settings: any
): number => {
  switch (workoutType) {
    case 'tabata': {
      const s = settings as TabataSettings;
      return (s.workTime + s.restTime) * s.rounds + (s.restBetweenExercises || 0);
    }
    case 'hiit': {
      const s = settings as HiitSettings;
      return (s.workTime + s.restTime) * s.rounds + (s.restBetweenExercises || 0);
    }
    case 'sets': {
      const s = settings as SetsSettings;
      return s.sets * (30 + s.restBetweenSets); // Assume 30s per set
    }
    case 'pyramid': {
      const s = settings as PyramidSettings;
      return s.sets * (30 + s.restBetweenSets);
    }
    case 'diamond': {
      const s = settings as DiamondSettings;
      return s.sets * (30 + s.restBetweenSets);
    }
    case 'amrap': {
      const s = settings as AmrapSettings;
      return s.duration;
    }
    case 'emom': {
      const s = settings as EmomSettings;
      return s.rounds * 60; // Each round is 1 minute
    }
    case 'timed': {
      const s = settings as TimedSettings;
      return s.sets * (s.duration + s.restBetweenSets);
    }
    default:
      return 0;
  }
};

