/**
 * useExercises - React hook for exercise management
 */

import { useEffect } from 'react';
import { useExerciseStore } from '../store/exerciseStore';
import { useAuthContext } from '../../auth/context/AuthContext';
import { Exercise, MuscleGroup } from '../../../types/models';

export const useExercises = () => {
  const { user } = useAuthContext();
  const {
    exercises,
    favoriteExercises,
    selectedExercise,
    isLoading,
    error,
    searchQuery,
    selectedMuscleGroup,
    setExercises,
    setFavoriteExercises,
    setSelectedExercise,
    setSearchQuery,
    setSelectedMuscleGroup,
    loadExercises,
    loadFavorites,
    createExercise,
    updateExercise,
    deleteExercise,
    toggleFavorite,
    searchByMuscleGroup,
    getFilteredExercises,
  } = useExerciseStore();

  // Load exercises on mount
  useEffect(() => {
    if (user) {
      loadExercises(user.id, user.familyId);
      loadFavorites(user.id);
    }
  }, [user?.id, user?.familyId]);

  // Handlers
  const handleCreateExercise = async (
    name: string,
    muscleGroups: MuscleGroup[],
    options?: Partial<Exercise>
  ) => {
    if (!user) throw new Error('User not authenticated');
    return await createExercise(user.id, name, muscleGroups, options);
  };

  const handleUpdateExercise = async (exerciseId: string, updates: Partial<Exercise>) => {
    await updateExercise(exerciseId, updates);
  };

  const handleDeleteExercise = async (exerciseId: string) => {
    await deleteExercise(exerciseId);
  };

  const handleToggleFavorite = async (exerciseId: string, isFavorite: boolean) => {
    await toggleFavorite(exerciseId, isFavorite);
  };

  const handleSearchByMuscleGroup = async (muscleGroup: MuscleGroup) => {
    if (!user) return;
    await searchByMuscleGroup(user.id, muscleGroup);
  };

  const handleRefresh = async () => {
    if (!user) return;
    await loadExercises(user.id, user.familyId);
    await loadFavorites(user.id);
  };

  return {
    // State
    exercises,
    favoriteExercises,
    selectedExercise,
    isLoading,
    error,
    searchQuery,
    selectedMuscleGroup,
    filteredExercises: getFilteredExercises(),

    // Setters
    setSelectedExercise,
    setSearchQuery,
    setSelectedMuscleGroup,

    // Actions
    createExercise: handleCreateExercise,
    updateExercise: handleUpdateExercise,
    deleteExercise: handleDeleteExercise,
    toggleFavorite: handleToggleFavorite,
    searchByMuscleGroup: handleSearchByMuscleGroup,
    refresh: handleRefresh,
  };
};

