/**
 * useMediaUpload - React hook for media upload functionality
 */

import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import * as MediaStorageService from '../services/MediaStorageService';
import { useAuthContext } from '../../auth/context/AuthContext';

export const useMediaUpload = () => {
  const { user } = useAuthContext();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  /**
   * Request camera permissions
   */
  const requestCameraPermission = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    return status === 'granted';
  };

  /**
   * Request media library permissions
   */
  const requestMediaLibraryPermission = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    return status === 'granted';
  };

  /**
   * Pick image from library
   */
  const pickImage = async () => {
    const hasPermission = await requestMediaLibraryPermission();
    if (!hasPermission) {
      setError('Media library permission denied');
      return null;
    }

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        return result.assets[0].uri;
      }
      return null;
    } catch (err: any) {
      setError(err.message);
      return null;
    }
  };

  /**
   * Take photo with camera
   */
  const takePhoto = async () => {
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) {
      setError('Camera permission denied');
      return null;
    }

    try {
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        return result.assets[0].uri;
      }
      return null;
    } catch (err: any) {
      setError(err.message);
      return null;
    }
  };

  /**
   * Pick video from library
   */
  const pickVideo = async () => {
    const hasPermission = await requestMediaLibraryPermission();
    if (!hasPermission) {
      setError('Media library permission denied');
      return null;
    }

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Videos,
        allowsEditing: true,
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        return result.assets[0].uri;
      }
      return null;
    } catch (err: any) {
      setError(err.message);
      return null;
    }
  };

  /**
   * Upload exercise image
   */
  const uploadExerciseImage = async (exerciseId: string, imageUri: string) => {
    if (!user) {
      setError('User not authenticated');
      return null;
    }

    setIsUploading(true);
    setError(null);
    setUploadProgress(0);

    try {
      setUploadProgress(50);
      const result = await MediaStorageService.uploadExerciseImage(user.id, exerciseId, imageUri);
      setUploadProgress(100);
      return result;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  /**
   * Upload exercise video
   */
  const uploadExerciseVideo = async (exerciseId: string, videoUri: string) => {
    if (!user) {
      setError('User not authenticated');
      return null;
    }

    setIsUploading(true);
    setError(null);
    setUploadProgress(0);

    try {
      setUploadProgress(50);
      const result = await MediaStorageService.uploadExerciseVideo(user.id, exerciseId, videoUri);
      setUploadProgress(100);
      return result;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  /**
   * Upload profile picture
   */
  const uploadProfilePicture = async (imageUri: string) => {
    if (!user) {
      setError('User not authenticated');
      return null;
    }

    setIsUploading(true);
    setError(null);
    setUploadProgress(0);

    try {
      setUploadProgress(50);
      const result = await MediaStorageService.uploadProfilePicture(user.id, imageUri);
      setUploadProgress(100);
      return result;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  /**
   * Delete exercise media
   */
  const deleteExerciseMedia = async (exerciseId: string) => {
    if (!user) {
      setError('User not authenticated');
      return;
    }

    setIsUploading(true);
    setError(null);

    try {
      await MediaStorageService.deleteExerciseMedia(user.id, exerciseId);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsUploading(false);
    }
  };

  return {
    isUploading,
    uploadProgress,
    error,
    pickImage,
    takePhoto,
    pickVideo,
    uploadExerciseImage,
    uploadExerciseVideo,
    uploadProfilePicture,
    deleteExerciseMedia,
  };
};

