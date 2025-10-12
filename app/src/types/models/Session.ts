/**
 * Session model representing a completed workout session
 * Based on Firestore sessions collection schema
 */

export type Mood = 'great' | 'good' | 'okay' | 'tired';

export type SyncStatus = 'synced' | 'pending' | 'conflict';

/**
 * Individual set data within an exercise
 */
export interface SetData {
  userId: string;
  weight?: number; // kg or lbs
  reps?: number;
  time?: number; // seconds
  notes?: string;
  completed: boolean;
}

/**
 * Exercise data within a session
 */
export interface SessionExercise {
  exerciseId: string;
  workoutExerciseId: string; // Reference to WorkoutExercise
  sets: SetData[];
  skipped: boolean;
  notes?: string;
}

/**
 * Session interface
 */
export interface Session {
  id: string;
  workoutId: string;
  userId: string;
  partnerId?: string;
  familyId?: string;
  startTime: Date;
  endTime?: Date;
  duration: number; // seconds
  exercises: SessionExercise[];
  notes?: string;
  mood?: Mood;
  syncStatus: SyncStatus;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Helper to create a new session
 */
export const createSession = (
  workoutId: string,
  userId: string,
  options?: Partial<Session>
): Omit<Session, 'id' | 'createdAt' | 'updatedAt'> => ({
  workoutId,
  userId,
  partnerId: options?.partnerId,
  familyId: options?.familyId,
  startTime: new Date(),
  endTime: options?.endTime,
  duration: options?.duration || 0,
  exercises: options?.exercises || [],
  notes: options?.notes,
  mood: options?.mood,
  syncStatus: options?.syncStatus || 'pending',
});

/**
 * Helper to create a new set
 */
export const createSet = (
  userId: string,
  options?: Partial<SetData>
): SetData => ({
  userId,
  weight: options?.weight,
  reps: options?.reps,
  time: options?.time,
  notes: options?.notes,
  completed: options?.completed || false,
});

/**
 * Helper to create a session exercise
 */
export const createSessionExercise = (
  exerciseId: string,
  workoutExerciseId: string,
  options?: Partial<SessionExercise>
): SessionExercise => ({
  exerciseId,
  workoutExerciseId,
  sets: options?.sets || [],
  skipped: options?.skipped || false,
  notes: options?.notes,
});

/**
 * Helper to calculate total volume for a session exercise
 */
export const calculateExerciseVolume = (sessionExercise: SessionExercise): number => {
  return sessionExercise.sets.reduce((total, set) => {
    if (set.weight && set.reps) {
      return total + set.weight * set.reps;
    }
    return total;
  }, 0);
};

/**
 * Helper to calculate total volume for a session
 */
export const calculateSessionVolume = (session: Session): number => {
  return session.exercises.reduce((total, exercise) => {
    return total + calculateExerciseVolume(exercise);
  }, 0);
};

/**
 * Helper to check if session is complete
 */
export const isSessionComplete = (session: Session): boolean => {
  return session.exercises.every(
    (exercise) =>
      exercise.skipped || exercise.sets.every((set) => set.completed)
  );
};

