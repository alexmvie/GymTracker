/**
 * ExerciseFormScreen - Create or edit an exercise
 */

import React, { useState, useRef } from 'react';
import {
   View,
   Text,
   StyleSheet,
   ScrollView,
   TextInput,
   TouchableOpacity,
   SafeAreaView,
   Alert,
   ActivityIndicator,
   Image,
   Modal,
   Dimensions,
} from 'react-native';
import { Video, ResizeMode, AVPlaybackStatus } from 'expo-av';
import { useNavigation } from '@react-navigation/native';
import { useExercises } from '../modules/exercises/hooks';
import { usePexels } from '../modules/exercises/hooks';
import { useMediaUpload } from '../modules/exercises/hooks';
import { MuscleGroup, EquipmentType, ExerciseType } from '../types/models';

const MUSCLE_GROUPS: MuscleGroup[] = [
   'chest',
   'back',
   'shoulders',
   'biceps',
   'triceps',
   'legs',
   'glutes',
   'abs',
   'cardio',
   'forearms',
   'calves',
   'traps',
   'lats',
   'core',
];

const EQUIPMENT_TYPES: EquipmentType[] = [
   'barbell',
   'dumbbell',
   'kettlebell',
   'machine',
   'cable',
   'bodyweight',
   'resistance-band',
   'other',
   'none',
];

const EXERCISE_TYPES: ExerciseType[] = [
   'strength',
   'cardio',
   'hiit',
   'pyramid',
   'superset',
   'circuit',
   'endurance',
   'flexibility',
   'other',
];

export const ExerciseFormScreen: React.FC = () => {
   const navigation = useNavigation();
   const { createExercise, isLoading } = useExercises();
   const { searchExerciseVideo, videos, isLoading: pexelsLoading } = usePexels();
   const { pickImage, uploadExerciseImage, isUploading } = useMediaUpload();

   // Form state
   const [name, setName] = useState('');
   const [description, setDescription] = useState('');
   const [selectedMuscleGroups, setSelectedMuscleGroups] = useState<MuscleGroup[]>([]);
   const [selectedEquipment, setSelectedEquipment] = useState<EquipmentType>('none');
   const [selectedExerciseType, setSelectedExerciseType] = useState<ExerciseType>('strength');
   const [difficulty, setDifficulty] = useState<'beginner' | 'intermediate' | 'advanced'>('intermediate');
   const [tags, setTags] = useState('');
   const [showPexelsSearch, setShowPexelsSearch] = useState(false);
   const [selectedPexelsVideo, setSelectedPexelsVideo] = useState<any>(null);
   const [previewVideo, setPreviewVideo] = useState<any>(null);
   const [showVideoPreview, setShowVideoPreview] = useState(false);
   const [isVideoPlaying, setIsVideoPlaying] = useState(false);
   const videoRef = useRef<Video>(null);

   const toggleMuscleGroup = (muscleGroup: MuscleGroup) => {
      if (selectedMuscleGroups.includes(muscleGroup)) {
         setSelectedMuscleGroups(selectedMuscleGroups.filter((mg) => mg !== muscleGroup));
      } else {
         setSelectedMuscleGroups([...selectedMuscleGroups, muscleGroup]);
      }
   };

   const handleSearchPexels = async () => {
      if (!name.trim()) {
         Alert.alert('Error', 'Please enter an exercise name first');
         return;
      }
      setShowPexelsSearch(true);
      await searchExerciseVideo(name);
   };

   const handleSelectPexelsVideo = (video: any) => {
      setSelectedPexelsVideo(video);
      setShowPexelsSearch(false);
      setShowVideoPreview(false);
   };

   const handlePreviewVideo = (video: any) => {
      setPreviewVideo(video);
      setShowVideoPreview(true);
      setIsVideoPlaying(false);
   };

   const handlePlayPause = async () => {
      if (!videoRef.current) return;

      if (isVideoPlaying) {
         await videoRef.current.pauseAsync();
      } else {
         await videoRef.current.playAsync();
      }
      setIsVideoPlaying(!isVideoPlaying);
   };

   const handleVideoStatusUpdate = (status: AVPlaybackStatus) => {
      if (status.isLoaded) {
         setIsVideoPlaying(status.isPlaying);
      }
   };

   const handleSubmit = async () => {
      // Validation
      if (!name.trim()) {
         Alert.alert('Error', 'Please enter an exercise name');
         return;
      }
      if (selectedMuscleGroups.length === 0) {
         Alert.alert('Error', 'Please select at least one muscle group');
         return;
      }

      try {
         const tagsArray = tags
            .split(',')
            .map((t) => t.trim())
            .filter((t) => t.length > 0);

         const exerciseData: any = {
            instructions: description.trim(), // Map description to instructions
            equipment: selectedEquipment,
            exerciseType: selectedExerciseType,
            difficulty,
            tags: tagsArray,
            isPublic: false,
         };

         // Add Pexels video if selected
         if (selectedPexelsVideo) {
            exerciseData.media = {
               activeSource: 'pexels' as const,
               pexelsVideoId: selectedPexelsVideo.id.toString(),
               pexelsQuery: name.trim(),
            };
         }

         console.log('Creating exercise with data:', JSON.stringify(exerciseData, null, 2));
         await createExercise(name.trim(), selectedMuscleGroups, exerciseData);

         Alert.alert('Success', 'Exercise created successfully!', [
            {
               text: 'OK',
               onPress: () => navigation.goBack(),
            },
         ]);
      } catch (error: any) {
         Alert.alert('Error', error.message || 'Failed to create exercise');
      }
   };

   return (
      <SafeAreaView style={styles.container}>
         <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.content}
         >
            {/* Header */}
            <View style={styles.header}>
               <TouchableOpacity
                  onPress={() => navigation.goBack()}
                  style={styles.backButton}
               >
                  <Text style={styles.backButtonText}>← Back</Text>
               </TouchableOpacity>
               <Text style={styles.title}>New Exercise</Text>
            </View>

            {/* Exercise Name */}
            <View style={styles.section}>
               <Text style={styles.label}>Exercise Name *</Text>
               <TextInput
                  style={styles.input}
                  placeholder='e.g., Bench Press'
                  value={name}
                  onChangeText={setName}
                  placeholderTextColor='#8E8E93'
               />
            </View>

            {/* Description */}
            <View style={styles.section}>
               <Text style={styles.label}>Description</Text>
               <TextInput
                  style={[styles.input, styles.textArea]}
                  placeholder='How to perform this exercise...'
                  value={description}
                  onChangeText={setDescription}
                  multiline
                  numberOfLines={4}
                  placeholderTextColor='#8E8E93'
               />
            </View>

            {/* Muscle Groups */}
            <View style={styles.section}>
               <Text style={styles.label}>Muscle Groups *</Text>
               <View style={styles.chipsContainer}>
                  {MUSCLE_GROUPS.map((mg) => (
                     <TouchableOpacity
                        key={mg}
                        style={[styles.chip, selectedMuscleGroups.includes(mg) && styles.chipSelected]}
                        onPress={() => toggleMuscleGroup(mg)}
                     >
                        <Text style={[styles.chipText, selectedMuscleGroups.includes(mg) && styles.chipTextSelected]}>{mg}</Text>
                     </TouchableOpacity>
                  ))}
               </View>
            </View>

            {/* Equipment */}
            <View style={styles.section}>
               <Text style={styles.label}>Equipment</Text>
               <View style={styles.chipsContainer}>
                  {EQUIPMENT_TYPES.map((eq) => (
                     <TouchableOpacity
                        key={eq}
                        style={[styles.chip, selectedEquipment === eq && styles.chipSelected]}
                        onPress={() => setSelectedEquipment(eq)}
                     >
                        <Text style={[styles.chipText, selectedEquipment === eq && styles.chipTextSelected]}>{eq}</Text>
                     </TouchableOpacity>
                  ))}
               </View>
            </View>

            {/* Exercise Type */}
            <View style={styles.section}>
               <Text style={styles.label}>Exercise Type</Text>
               <View style={styles.chipsContainer}>
                  {EXERCISE_TYPES.map((type) => (
                     <TouchableOpacity
                        key={type}
                        style={[styles.chip, selectedExerciseType === type && styles.chipSelected]}
                        onPress={() => setSelectedExerciseType(type)}
                     >
                        <Text style={[styles.chipText, selectedExerciseType === type && styles.chipTextSelected]}>
                           {type.toUpperCase()}
                        </Text>
                     </TouchableOpacity>
                  ))}
               </View>
            </View>

            {/* Difficulty */}
            <View style={styles.section}>
               <Text style={styles.label}>Difficulty</Text>
               <View style={styles.difficultyContainer}>
                  {(['beginner', 'intermediate', 'advanced'] as const).map((diff) => (
                     <TouchableOpacity
                        key={diff}
                        style={[styles.difficultyButton, difficulty === diff && styles.difficultyButtonSelected]}
                        onPress={() => setDifficulty(diff)}
                     >
                        <Text style={[styles.difficultyText, difficulty === diff && styles.difficultyTextSelected]}>
                           {diff.charAt(0).toUpperCase() + diff.slice(1)}
                        </Text>
                     </TouchableOpacity>
                  ))}
               </View>
            </View>

            {/* Tags */}
            <View style={styles.section}>
               <Text style={styles.label}>Tags (comma separated)</Text>
               <TextInput
                  style={styles.input}
                  placeholder='e.g., compound, strength, push'
                  value={tags}
                  onChangeText={setTags}
                  placeholderTextColor='#8E8E93'
               />
            </View>

            {/* Media Section */}
            <View style={styles.section}>
               <Text style={styles.label}>Exercise Video</Text>
               <TouchableOpacity
                  style={styles.mediaButton}
                  onPress={handleSearchPexels}
                  disabled={pexelsLoading}
               >
                  {pexelsLoading ? (
                     <ActivityIndicator color='#007AFF' />
                  ) : (
                     <Text style={styles.mediaButtonText}>
                        {selectedPexelsVideo ? '✓ Video Selected' : '🎥 Search Free Videos'}
                     </Text>
                  )}
               </TouchableOpacity>
               {selectedPexelsVideo && <Text style={styles.selectedVideoText}>Video: {selectedPexelsVideo.id}</Text>}
            </View>

            {/* Pexels Search Results */}
            {showPexelsSearch && videos.length > 0 && (
               <View style={styles.section}>
                  <View style={styles.videoListHeader}>
                     <Text style={styles.label}>Select a Video ({videos.length} found):</Text>
                     <TouchableOpacity onPress={() => setShowPexelsSearch(false)}>
                        <Text style={styles.closeButton}>✕</Text>
                     </TouchableOpacity>
                  </View>
                  <ScrollView
                     style={styles.videoScrollView}
                     nestedScrollEnabled={true}
                  >
                     {videos.map((video) => (
                        <View
                           key={video.id}
                           style={styles.videoOptionContainer}
                        >
                           <TouchableOpacity
                              style={styles.videoOption}
                              onPress={() => handlePreviewVideo(video)}
                           >
                              <Image
                                 source={{ uri: video.image }}
                                 style={styles.videoThumbnail}
                                 resizeMode='cover'
                              />
                              <View style={styles.videoInfo}>
                                 <Text
                                    style={styles.videoTitle}
                                    numberOfLines={2}
                                 >
                                    {video.user?.name ? `By ${video.user.name}` : `Video ${video.id}`}
                                 </Text>
                                 <Text style={styles.videoMeta}>
                                    {video.width}x{video.height} • {Math.floor(video.duration || 0)}s
                                 </Text>
                                 <Text style={styles.previewHint}>Tap to preview</Text>
                              </View>
                           </TouchableOpacity>
                           <TouchableOpacity
                              style={styles.selectButton}
                              onPress={() => handleSelectPexelsVideo(video)}
                           >
                              <Text style={styles.selectButtonText}>Select</Text>
                           </TouchableOpacity>
                        </View>
                     ))}
                  </ScrollView>
               </View>
            )}

            {/* Submit Button */}
            <TouchableOpacity
               style={[styles.submitButton, (isLoading || isUploading) && styles.submitButtonDisabled]}
               onPress={handleSubmit}
               disabled={isLoading || isUploading}
            >
               {isLoading || isUploading ? (
                  <ActivityIndicator color='#FFFFFF' />
               ) : (
                  <Text style={styles.submitButtonText}>Create Exercise</Text>
               )}
            </TouchableOpacity>
         </ScrollView>

         {/* Video Preview Modal */}
         <Modal
            visible={showVideoPreview}
            transparent={true}
            animationType='fade'
            onRequestClose={() => setShowVideoPreview(false)}
         >
            <View style={styles.modalOverlay}>
               <View style={styles.modalContent}>
                  <View style={styles.modalHeader}>
                     <Text style={styles.modalTitle}>Video Preview</Text>
                     <TouchableOpacity onPress={() => setShowVideoPreview(false)}>
                        <Text style={styles.modalClose}>✕</Text>
                     </TouchableOpacity>
                  </View>

                  {previewVideo && (
                     <>
                        <View style={styles.videoPlayerContainer}>
                           <Video
                              ref={videoRef}
                              source={{ uri: previewVideo.video_files?.[0]?.link }}
                              style={styles.videoPlayer}
                              resizeMode={ResizeMode.CONTAIN}
                              useNativeControls={false}
                              onPlaybackStatusUpdate={handleVideoStatusUpdate}
                              shouldPlay={false}
                           />
                           <TouchableOpacity
                              style={styles.playPauseButton}
                              onPress={handlePlayPause}
                           >
                              <Text style={styles.playPauseIcon}>{isVideoPlaying ? '⏸' : '▶'}</Text>
                           </TouchableOpacity>
                        </View>

                        <View style={styles.previewInfo}>
                           <Text style={styles.previewTitle}>
                              {previewVideo.user?.name ? `By ${previewVideo.user.name}` : `Video ${previewVideo.id}`}
                           </Text>
                           <Text style={styles.previewMeta}>
                              {previewVideo.width}x{previewVideo.height} • {Math.floor(previewVideo.duration || 0)}s
                           </Text>
                        </View>

                        <View style={styles.modalActions}>
                           <TouchableOpacity
                              style={[styles.modalButton, styles.modalButtonPrimary]}
                              onPress={() => handleSelectPexelsVideo(previewVideo)}
                           >
                              <Text style={[styles.modalButtonText, styles.modalButtonTextPrimary]}>✓ Select This Video</Text>
                           </TouchableOpacity>
                        </View>
                     </>
                  )}
               </View>
            </View>
         </Modal>
      </SafeAreaView>
   );
};

const styles = StyleSheet.create({
   container: {
      flex: 1,
      backgroundColor: '#F2F2F7',
   },
   scrollView: {
      flex: 1,
   },
   content: {
      padding: 20,
      paddingBottom: 40,
   },
   header: {
      marginBottom: 24,
   },
   backButton: {
      marginBottom: 12,
   },
   backButtonText: {
      fontSize: 16,
      color: '#007AFF',
   },
   title: {
      fontSize: 32,
      fontWeight: 'bold',
      color: '#000000',
   },
   section: {
      marginBottom: 24,
   },
   label: {
      fontSize: 16,
      fontWeight: '600',
      color: '#000000',
      marginBottom: 8,
   },
   input: {
      backgroundColor: '#FFFFFF',
      borderRadius: 8,
      padding: 12,
      fontSize: 16,
      color: '#000000',
      borderWidth: 1,
      borderColor: '#E5E5EA',
   },
   textArea: {
      height: 100,
      textAlignVertical: 'top',
   },
   chipsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginHorizontal: -4,
   },
   chip: {
      backgroundColor: '#FFFFFF',
      borderRadius: 16,
      paddingHorizontal: 16,
      paddingVertical: 8,
      margin: 4,
      borderWidth: 1,
      borderColor: '#E5E5EA',
   },
   chipSelected: {
      backgroundColor: '#007AFF',
      borderColor: '#007AFF',
   },
   chipText: {
      fontSize: 14,
      color: '#000000',
      textTransform: 'capitalize',
   },
   chipTextSelected: {
      color: '#FFFFFF',
   },
   difficultyContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
   },
   difficultyButton: {
      flex: 1,
      backgroundColor: '#FFFFFF',
      borderRadius: 8,
      padding: 12,
      marginHorizontal: 4,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#E5E5EA',
   },
   difficultyButtonSelected: {
      backgroundColor: '#007AFF',
      borderColor: '#007AFF',
   },
   difficultyText: {
      fontSize: 16,
      fontWeight: '600',
      color: '#000000',
   },
   difficultyTextSelected: {
      color: '#FFFFFF',
   },
   mediaButton: {
      backgroundColor: '#FFFFFF',
      borderRadius: 8,
      padding: 16,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#E5E5EA',
   },
   mediaButtonText: {
      fontSize: 16,
      fontWeight: '600',
      color: '#007AFF',
   },
   selectedVideoText: {
      marginTop: 8,
      fontSize: 14,
      color: '#34C759',
   },
   videoListHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
   },
   closeButton: {
      fontSize: 24,
      color: '#8E8E93',
      fontWeight: '600',
   },
   videoScrollView: {
      maxHeight: 400,
   },
   videoOptionContainer: {
      marginBottom: 12,
   },
   videoOption: {
      backgroundColor: '#FFFFFF',
      borderRadius: 8,
      padding: 12,
      borderWidth: 1,
      borderColor: '#E5E5EA',
      flexDirection: 'row',
      alignItems: 'center',
   },
   videoThumbnail: {
      width: 80,
      height: 80,
      borderRadius: 6,
      marginRight: 12,
   },
   videoInfo: {
      flex: 1,
   },
   videoTitle: {
      fontSize: 14,
      fontWeight: '600',
      color: '#000000',
      marginBottom: 4,
   },
   videoMeta: {
      fontSize: 12,
      color: '#8E8E93',
      marginBottom: 4,
   },
   previewHint: {
      fontSize: 11,
      color: '#007AFF',
      fontStyle: 'italic',
   },
   selectButton: {
      backgroundColor: '#007AFF',
      borderRadius: 6,
      paddingVertical: 8,
      paddingHorizontal: 16,
      alignItems: 'center',
      marginTop: 8,
   },
   selectButtonText: {
      fontSize: 14,
      fontWeight: '600',
      color: '#FFFFFF',
   },
   videoOptionText: {
      fontSize: 14,
      color: '#000000',
   },
   modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
   },
   modalContent: {
      backgroundColor: '#FFFFFF',
      borderRadius: 16,
      padding: 20,
      width: '100%',
      maxWidth: 400,
   },
   modalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16,
   },
   modalTitle: {
      fontSize: 20,
      fontWeight: '700',
      color: '#000000',
   },
   modalClose: {
      fontSize: 28,
      color: '#8E8E93',
      fontWeight: '600',
   },
   videoPlayerContainer: {
      width: '100%',
      height: 250,
      backgroundColor: '#000000',
      borderRadius: 12,
      marginBottom: 16,
      position: 'relative',
      overflow: 'hidden',
   },
   videoPlayer: {
      width: '100%',
      height: '100%',
   },
   playPauseButton: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: [{ translateX: -30 }, { translateY: -30 }],
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      justifyContent: 'center',
      alignItems: 'center',
   },
   playPauseIcon: {
      fontSize: 24,
      color: '#FFFFFF',
   },
   previewThumbnail: {
      width: '100%',
      height: 200,
      borderRadius: 12,
      marginBottom: 16,
   },
   previewInfo: {
      marginBottom: 20,
   },
   previewTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: '#000000',
      marginBottom: 6,
   },
   previewMeta: {
      fontSize: 14,
      color: '#8E8E93',
   },
   modalActions: {
      gap: 12,
   },
   modalButton: {
      backgroundColor: '#F2F2F7',
      borderRadius: 10,
      padding: 14,
      alignItems: 'center',
   },
   modalButtonPrimary: {
      backgroundColor: '#007AFF',
   },
   modalButtonText: {
      fontSize: 16,
      fontWeight: '600',
      color: '#000000',
   },
   modalButtonTextPrimary: {
      color: '#FFFFFF',
   },
   submitButton: {
      backgroundColor: '#007AFF',
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      marginTop: 8,
   },
   submitButtonDisabled: {
      backgroundColor: '#8E8E93',
   },
   submitButtonText: {
      fontSize: 18,
      fontWeight: '600',
      color: '#FFFFFF',
   },
});
