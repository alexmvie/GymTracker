/**
 * ExerciseLibraryScreen - Browse and manage exercises
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, SafeAreaView, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useExercises } from '../modules/exercises/hooks';
import { Exercise, MuscleGroup } from '../types/models';

const MUSCLE_GROUPS: MuscleGroup[] = ['chest', 'back', 'shoulders', 'biceps', 'triceps', 'legs', 'glutes', 'abs', 'cardio'];

export const ExerciseLibraryScreen: React.FC = () => {
   const navigation = useNavigation();
   const {
      filteredExercises,
      isLoading,
      error,
      searchQuery,
      setSearchQuery,
      selectedMuscleGroup,
      setSelectedMuscleGroup,
      toggleFavorite,
   } = useExercises();

   const [showFilters, setShowFilters] = useState(false);

   const handleToggleFavorite = async (exerciseId: string, isFavorite: boolean) => {
      try {
         await toggleFavorite(exerciseId, !isFavorite);
      } catch (err) {
         console.error('Error toggling favorite:', err);
      }
   };

   const renderExerciseItem = ({ item }: { item: Exercise }) => (
      <TouchableOpacity style={styles.exerciseCard}>
         <View style={styles.exerciseContent}>
            <View style={styles.exerciseHeader}>
               <Text style={styles.exerciseName}>{item.name}</Text>
               <TouchableOpacity
                  onPress={() => handleToggleFavorite(item.id, item.isFavorite)}
                  style={styles.favoriteButton}
               >
                  <Text style={styles.favoriteIcon}>{item.isFavorite ? '❤️' : '🤍'}</Text>
               </TouchableOpacity>
            </View>
            <View style={styles.muscleGroupsContainer}>
               {item.muscleGroups.map((mg, index) => (
                  <View
                     key={index}
                     style={styles.muscleGroupBadge}
                  >
                     <Text style={styles.muscleGroupText}>{mg}</Text>
                  </View>
               ))}
            </View>
            {item.equipment && <Text style={styles.equipmentText}>Equipment: {item.equipment}</Text>}
         </View>
      </TouchableOpacity>
   );

   const renderMuscleGroupFilter = (muscleGroup: MuscleGroup) => {
      const isSelected = selectedMuscleGroup === muscleGroup;
      return (
         <TouchableOpacity
            key={muscleGroup}
            style={[styles.filterChip, isSelected && styles.filterChipSelected]}
            onPress={() => setSelectedMuscleGroup(isSelected ? null : muscleGroup)}
         >
            <Text style={[styles.filterChipText, isSelected && styles.filterChipTextSelected]}>{muscleGroup}</Text>
         </TouchableOpacity>
      );
   };

   return (
      <SafeAreaView style={styles.container}>
         {/* Search Bar */}
         <View style={styles.searchContainer}>
            <TextInput
               style={styles.searchInput}
               placeholder='Search exercises...'
               value={searchQuery}
               onChangeText={setSearchQuery}
               placeholderTextColor='#8E8E93'
            />
            <TouchableOpacity
               style={styles.filterButton}
               onPress={() => setShowFilters(!showFilters)}
            >
               <Text style={styles.filterButtonText}>{showFilters ? '✕' : '☰'}</Text>
            </TouchableOpacity>
         </View>

         {/* Muscle Group Filters */}
         {showFilters && (
            <View style={styles.filtersContainer}>
               <Text style={styles.filtersTitle}>Filter by Muscle Group:</Text>
               <View style={styles.filtersChips}>{MUSCLE_GROUPS.map(renderMuscleGroupFilter)}</View>
            </View>
         )}

         {/* Exercise List */}
         {isLoading ? (
            <View style={styles.loadingContainer}>
               <ActivityIndicator
                  size='large'
                  color='#007AFF'
               />
               <Text style={styles.loadingText}>Loading exercises...</Text>
            </View>
         ) : error ? (
            <View style={styles.errorContainer}>
               <Text style={styles.errorText}>Error: {error}</Text>
            </View>
         ) : filteredExercises.length === 0 ? (
            <View style={styles.emptyContainer}>
               <Text style={styles.emptyIcon}>💪</Text>
               <Text style={styles.emptyText}>No exercises found</Text>
               <Text style={styles.emptySubtext}>
                  {searchQuery || selectedMuscleGroup
                     ? 'Try adjusting your filters'
                     : 'Create your first exercise to get started!'}
               </Text>
            </View>
         ) : (
            <FlatList
               data={filteredExercises}
               renderItem={renderExerciseItem}
               keyExtractor={(item) => item.id}
               contentContainerStyle={styles.listContent}
               showsVerticalScrollIndicator={false}
            />
         )}

         {/* Add Exercise Button */}
         <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate('ExerciseForm' as never)}
         >
            <Text style={styles.addButtonText}>+ Add Exercise</Text>
         </TouchableOpacity>
      </SafeAreaView>
   );
};

const styles = StyleSheet.create({
   container: {
      flex: 1,
      backgroundColor: '#F2F2F7',
   },
   searchContainer: {
      flexDirection: 'row',
      padding: 16,
      backgroundColor: '#FFFFFF',
      borderBottomWidth: 1,
      borderBottomColor: '#E5E5EA',
   },
   searchInput: {
      flex: 1,
      height: 40,
      backgroundColor: '#F2F2F7',
      borderRadius: 8,
      paddingHorizontal: 12,
      fontSize: 16,
      color: '#000000',
   },
   filterButton: {
      width: 40,
      height: 40,
      marginLeft: 8,
      backgroundColor: '#007AFF',
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
   },
   filterButtonText: {
      fontSize: 20,
      color: '#FFFFFF',
   },
   filtersContainer: {
      backgroundColor: '#FFFFFF',
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: '#E5E5EA',
   },
   filtersTitle: {
      fontSize: 14,
      fontWeight: '600',
      color: '#8E8E93',
      marginBottom: 12,
   },
   filtersChips: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginHorizontal: -4,
   },
   filterChip: {
      backgroundColor: '#F2F2F7',
      borderRadius: 16,
      paddingHorizontal: 12,
      paddingVertical: 6,
      margin: 4,
   },
   filterChipSelected: {
      backgroundColor: '#007AFF',
   },
   filterChipText: {
      fontSize: 14,
      color: '#000000',
      textTransform: 'capitalize',
   },
   filterChipTextSelected: {
      color: '#FFFFFF',
   },
   listContent: {
      padding: 16,
   },
   exerciseCard: {
      backgroundColor: '#FFFFFF',
      borderRadius: 12,
      marginBottom: 12,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
   },
   exerciseContent: {
      padding: 16,
   },
   exerciseHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
   },
   exerciseName: {
      fontSize: 18,
      fontWeight: '600',
      color: '#000000',
      flex: 1,
   },
   favoriteButton: {
      padding: 4,
   },
   favoriteIcon: {
      fontSize: 24,
   },
   muscleGroupsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginBottom: 8,
   },
   muscleGroupBadge: {
      backgroundColor: '#E5E5EA',
      borderRadius: 12,
      paddingHorizontal: 10,
      paddingVertical: 4,
      marginRight: 6,
      marginBottom: 4,
   },
   muscleGroupText: {
      fontSize: 12,
      color: '#000000',
      textTransform: 'capitalize',
   },
   equipmentText: {
      fontSize: 14,
      color: '#8E8E93',
   },
   loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
   },
   loadingText: {
      marginTop: 12,
      fontSize: 16,
      color: '#8E8E93',
   },
   errorContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
   },
   errorText: {
      fontSize: 16,
      color: '#FF3B30',
      textAlign: 'center',
   },
   emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
   },
   emptyIcon: {
      fontSize: 64,
      marginBottom: 16,
   },
   emptyText: {
      fontSize: 18,
      fontWeight: '600',
      color: '#000000',
      marginBottom: 8,
   },
   emptySubtext: {
      fontSize: 14,
      color: '#8E8E93',
      textAlign: 'center',
   },
   addButton: {
      position: 'absolute',
      bottom: 20,
      right: 20,
      backgroundColor: '#007AFF',
      borderRadius: 28,
      paddingHorizontal: 24,
      paddingVertical: 14,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
   },
   addButtonText: {
      fontSize: 16,
      fontWeight: '600',
      color: '#FFFFFF',
   },
});
