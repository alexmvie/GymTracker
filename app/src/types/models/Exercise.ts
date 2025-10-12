/**
 * Exercise model representing an exercise in the GymTracker app
 * Based on Firestore exercises collection schema
 */

export type MuscleGroup =
   | 'chest'
   | 'back'
   | 'shoulders'
   | 'biceps'
   | 'triceps'
   | 'forearms'
   | 'abs'
   | 'obliques'
   | 'quads'
   | 'hamstrings'
   | 'glutes'
   | 'calves'
   | 'cardio'
   | 'full-body';

export type Equipment =
   | 'barbell'
   | 'dumbbell'
   | 'kettlebell'
   | 'machine'
   | 'cable'
   | 'bodyweight'
   | 'resistance-band'
   | 'medicine-ball'
   | 'none';

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export type ExerciseType =
   | 'strength'
   | 'cardio'
   | 'hiit'
   | 'pyramid'
   | 'superset'
   | 'circuit'
   | 'endurance'
   | 'flexibility'
   | 'other';

export type MediaSource = 'pexels' | 'custom' | 'none';

/**
 * Media configuration for exercises
 * Supports both Pexels API (free) and custom Firebase Storage uploads
 */
export interface ExerciseMedia {
   // Pexels stock media (free, no storage cost)
   pexelsVideoId?: string;
   pexelsImageId?: string;
   pexelsQuery?: string; // e.g., "bench press exercise"

   // Custom user media (Firebase Storage URLs)
   customImageUrl?: string;
   customVideoUrl?: string;
   customThumbnailUrl?: string;

   // Active source
   activeSource: MediaSource;

   // Metadata
   imageSize?: number; // bytes
   videoSize?: number; // bytes
   videoDuration?: number; // seconds
}

/**
 * Exercise interface
 */
export interface Exercise {
   id: string;
   userId: string;
   familyId?: string;
   name: string;
   muscleGroups: MuscleGroup[];
   equipment?: Equipment;
   difficulty: Difficulty;
   exerciseType?: ExerciseType;
   instructions?: string;
   tips?: string;
   media: ExerciseMedia;
   isPublic: boolean;
   isFavorite: boolean;
   tags: string[];
   createdAt: Date;
   updatedAt: Date;
}

/**
 * Default media configuration for new exercises
 */
export const DEFAULT_EXERCISE_MEDIA: ExerciseMedia = {
   activeSource: 'none',
};

/**
 * Helper to create a new exercise
 */
export const createExercise = (
   userId: string,
   name: string,
   muscleGroups: MuscleGroup[],
   options?: Partial<Exercise>
): Omit<Exercise, 'id' | 'createdAt' | 'updatedAt'> => ({
   userId,
   name,
   muscleGroups,
   equipment: options?.equipment,
   difficulty: options?.difficulty || 'beginner',
   exerciseType: options?.exerciseType,
   instructions: options?.instructions,
   tips: options?.tips,
   media: options?.media || DEFAULT_EXERCISE_MEDIA,
   isPublic: options?.isPublic || false,
   isFavorite: options?.isFavorite || false,
   tags: options?.tags || [],
   familyId: options?.familyId,
});
