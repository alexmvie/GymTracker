/**
 * Exercise Store - Zustand state management for exercises
 */

import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { Exercise, MuscleGroup } from '../../../types/models';
import * as ExerciseService from '../services/ExerciseService';

interface ExerciseState {
  // State
  exercises: Exercise[];
  favoriteExercises: Exercise[];
  selectedExercise: Exercise | null;
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  selectedMuscleGroup: MuscleGroup | null;

  // Actions
  setExercises: (exercises: Exercise[]) => void;
  setFavoriteExercises: (exercises: Exercise[]) => void;
  setSelectedExercise: (exercise: Exercise | null) => void;
  setSearchQuery: (query: string) => void;
  setSelectedMuscleGroup: (muscleGroup: MuscleGroup | null) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;

  // Async actions
  loadExercises: (userId: string, familyId?: string) => Promise<void>;
  loadFavorites: (userId: string) => Promise<void>;
  createExercise: (
    userId: string,
    name: string,
    muscleGroups: MuscleGroup[],
    options?: Partial<Exercise>
  ) => Promise<Exercise>;
  updateExercise: (exerciseId: string, updates: Partial<Exercise>) => Promise<void>;
  deleteExercise: (exerciseId: string) => Promise<void>;
  toggleFavorite: (exerciseId: string, isFavorite: boolean) => Promise<void>;
  searchByMuscleGroup: (userId: string, muscleGroup: MuscleGroup) => Promise<void>;

  // Computed
  getFilteredExercises: () => Exercise[];
}

export const useExerciseStore = create<ExerciseState>()(
  immer((set, get) => ({
    // Initial state
    exercises: [],
    favoriteExercises: [],
    selectedExercise: null,
    isLoading: false,
    error: null,
    searchQuery: '',
    selectedMuscleGroup: null,

    // Setters
    setExercises: (exercises) =>
      set((state) => {
        state.exercises = exercises;
      }),

    setFavoriteExercises: (exercises) =>
      set((state) => {
        state.favoriteExercises = exercises;
      }),

    setSelectedExercise: (exercise) =>
      set((state) => {
        state.selectedExercise = exercise;
      }),

    setSearchQuery: (query) =>
      set((state) => {
        state.searchQuery = query;
      }),

    setSelectedMuscleGroup: (muscleGroup) =>
      set((state) => {
        state.selectedMuscleGroup = muscleGroup;
      }),

    setLoading: (isLoading) =>
      set((state) => {
        state.isLoading = isLoading;
      }),

    setError: (error) =>
      set((state) => {
        state.error = error;
      }),

    // Async actions
    loadExercises: async (userId, familyId) => {
      set((state) => {
        state.isLoading = true;
        state.error = null;
      });

      try {
        const exercises = await ExerciseService.getAllAccessibleExercises(userId, familyId);
        set((state) => {
          state.exercises = exercises;
          state.isLoading = false;
        });
      } catch (error: any) {
        set((state) => {
          state.error = error.message;
          state.isLoading = false;
        });
      }
    },

    loadFavorites: async (userId) => {
      try {
        const favorites = await ExerciseService.getFavoriteExercises(userId);
        set((state) => {
          state.favoriteExercises = favorites;
        });
      } catch (error: any) {
        console.error('Error loading favorites:', error);
      }
    },

    createExercise: async (userId, name, muscleGroups, options) => {
      set((state) => {
        state.isLoading = true;
        state.error = null;
      });

      try {
        const exercise = await ExerciseService.createExerciseInFirestore(
          userId,
          name,
          muscleGroups,
          options
        );

        set((state) => {
          state.exercises.push(exercise);
          state.isLoading = false;
        });

        return exercise;
      } catch (error: any) {
        set((state) => {
          state.error = error.message;
          state.isLoading = false;
        });
        throw error;
      }
    },

    updateExercise: async (exerciseId, updates) => {
      set((state) => {
        state.isLoading = true;
        state.error = null;
      });

      try {
        await ExerciseService.updateExercise(exerciseId, updates);

        set((state) => {
          const index = state.exercises.findIndex((ex) => ex.id === exerciseId);
          if (index !== -1) {
            state.exercises[index] = { ...state.exercises[index], ...updates };
          }
          state.isLoading = false;
        });
      } catch (error: any) {
        set((state) => {
          state.error = error.message;
          state.isLoading = false;
        });
        throw error;
      }
    },

    deleteExercise: async (exerciseId) => {
      set((state) => {
        state.isLoading = true;
        state.error = null;
      });

      try {
        await ExerciseService.deleteExercise(exerciseId);

        set((state) => {
          state.exercises = state.exercises.filter((ex) => ex.id !== exerciseId);
          state.favoriteExercises = state.favoriteExercises.filter((ex) => ex.id !== exerciseId);
          state.isLoading = false;
        });
      } catch (error: any) {
        set((state) => {
          state.error = error.message;
          state.isLoading = false;
        });
        throw error;
      }
    },

    toggleFavorite: async (exerciseId, isFavorite) => {
      try {
        await ExerciseService.toggleFavorite(exerciseId, isFavorite);

        set((state) => {
          const index = state.exercises.findIndex((ex) => ex.id === exerciseId);
          if (index !== -1) {
            state.exercises[index].isFavorite = isFavorite;
          }

          if (isFavorite) {
            const exercise = state.exercises[index];
            if (exercise && !state.favoriteExercises.find((ex) => ex.id === exerciseId)) {
              state.favoriteExercises.push(exercise);
            }
          } else {
            state.favoriteExercises = state.favoriteExercises.filter(
              (ex) => ex.id !== exerciseId
            );
          }
        });
      } catch (error: any) {
        console.error('Error toggling favorite:', error);
        throw error;
      }
    },

    searchByMuscleGroup: async (userId, muscleGroup) => {
      set((state) => {
        state.isLoading = true;
        state.error = null;
      });

      try {
        const exercises = await ExerciseService.searchExercisesByMuscleGroup(userId, muscleGroup);
        set((state) => {
          state.exercises = exercises;
          state.selectedMuscleGroup = muscleGroup;
          state.isLoading = false;
        });
      } catch (error: any) {
        set((state) => {
          state.error = error.message;
          state.isLoading = false;
        });
      }
    },

    // Computed
    getFilteredExercises: () => {
      const { exercises, searchQuery, selectedMuscleGroup } = get();

      let filtered = exercises;

      // Filter by search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filtered = filtered.filter(
          (ex) =>
            ex.name.toLowerCase().includes(query) ||
            ex.muscleGroups.some((mg) => mg.toLowerCase().includes(query)) ||
            ex.tags.some((tag) => tag.toLowerCase().includes(query))
        );
      }

      // Filter by muscle group
      if (selectedMuscleGroup) {
        filtered = filtered.filter((ex) => ex.muscleGroups.includes(selectedMuscleGroup));
      }

      return filtered;
    },
  }))
);

