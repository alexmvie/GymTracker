/**
 * Workout and WorkoutExercise models
 * Based on plan-1.1.md with flexible workout types
 */

import {
  WorkoutType,
  AssignedTo,
  TabataSettings,
  HiitSettings,
  SetsSettings,
  PyramidSettings,
  DiamondSettings,
  AmrapSettings,
  EmomSettings,
  TimedSettings,
} from './WorkoutTypes';

export type WorkoutDifficulty = 'easy' | 'medium' | 'hard';

/**
 * Each exercise in a workout with flexible workout types
 */
export interface WorkoutExercise {
  id: string;
  exerciseId: string; // Reference to Exercise in exercises collection
  order: number; // Display order in workout
  workoutType: WorkoutType;

  // For couples: who performs this exercise?
  assignedTo?: AssignedTo;

  // Type-specific settings (only one will be populated based on workoutType)
  tabataSettings?: TabataSettings;
  hiitSettings?: HiitSettings;
  setsSettings?: SetsSettings;
  pyramidSettings?: PyramidSettings;
  diamondSettings?: DiamondSettings;
  amrapSettings?: AmrapSettings;
  emomSettings?: EmomSettings;
  timedSettings?: TimedSettings;

  notes?: string;
}

/**
 * Workout interface
 */
export interface Workout {
  id: string;
  userId: string;
  familyId?: string;
  name: string;
  description?: string;
  difficulty: WorkoutDifficulty;
  estimatedDuration: number; // minutes
  exercises: WorkoutExercise[];
  tags: string[];
  isTemplate: boolean;
  scheduledFor?: Date;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Helper to create a new workout exercise
 */
export const createWorkoutExercise = (
  exerciseId: string,
  workoutType: WorkoutType,
  order: number,
  settings: any,
  options?: Partial<WorkoutExercise>
): Omit<WorkoutExercise, 'id'> => {
  const base: Omit<WorkoutExercise, 'id'> = {
    exerciseId,
    order,
    workoutType,
    assignedTo: options?.assignedTo || 'user',
    notes: options?.notes,
  };

  // Add type-specific settings
  switch (workoutType) {
    case 'tabata':
      base.tabataSettings = settings as TabataSettings;
      break;
    case 'hiit':
      base.hiitSettings = settings as HiitSettings;
      break;
    case 'sets':
      base.setsSettings = settings as SetsSettings;
      break;
    case 'pyramid':
      base.pyramidSettings = settings as PyramidSettings;
      break;
    case 'diamond':
      base.diamondSettings = settings as DiamondSettings;
      break;
    case 'amrap':
      base.amrapSettings = settings as AmrapSettings;
      break;
    case 'emom':
      base.emomSettings = settings as EmomSettings;
      break;
    case 'timed':
      base.timedSettings = settings as TimedSettings;
      break;
  }

  return base;
};

/**
 * Helper to create a new workout
 */
export const createWorkout = (
  userId: string,
  name: string,
  options?: Partial<Workout>
): Omit<Workout, 'id' | 'createdAt' | 'updatedAt'> => ({
  userId,
  name,
  description: options?.description,
  difficulty: options?.difficulty || 'medium',
  estimatedDuration: options?.estimatedDuration || 30,
  exercises: options?.exercises || [],
  tags: options?.tags || [],
  isTemplate: options?.isTemplate || false,
  scheduledFor: options?.scheduledFor,
  familyId: options?.familyId,
});

/**
 * Helper to get settings from a workout exercise
 */
export const getWorkoutExerciseSettings = (
  workoutExercise: WorkoutExercise
): any => {
  switch (workoutExercise.workoutType) {
    case 'tabata':
      return workoutExercise.tabataSettings;
    case 'hiit':
      return workoutExercise.hiitSettings;
    case 'sets':
      return workoutExercise.setsSettings;
    case 'pyramid':
      return workoutExercise.pyramidSettings;
    case 'diamond':
      return workoutExercise.diamondSettings;
    case 'amrap':
      return workoutExercise.amrapSettings;
    case 'emom':
      return workoutExercise.emomSettings;
    case 'timed':
      return workoutExercise.timedSettings;
    default:
      return null;
  }
};

