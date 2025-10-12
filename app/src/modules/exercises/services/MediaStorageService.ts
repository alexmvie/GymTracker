/**
 * MediaStorageService - Firebase Storage operations for exercise media
 */

import { getStorage, ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { getFirebaseApp } from '../../auth/services/firebaseApp';
import * as ImageManipulator from 'expo-image-manipulator';

/**
 * Get Firebase Storage instance
 */
const getFirebaseStorage = () => {
  const app = getFirebaseApp();
  return getStorage(app);
};

/**
 * Compress image before upload
 */
export const compressImage = async (
  uri: string,
  options?: {
    maxWidth?: number;
    maxHeight?: number;
    quality?: number;
  }
): Promise<{ uri: string; width: number; height: number }> => {
  const result = await ImageManipulator.manipulateAsync(
    uri,
    [
      {
        resize: {
          width: options?.maxWidth || 1024,
          height: options?.maxHeight || 1024,
        },
      },
    ],
    {
      compress: options?.quality || 0.8,
      format: ImageManipulator.SaveFormat.JPEG,
    }
  );

  return result;
};

/**
 * Create thumbnail from image
 */
export const createThumbnail = async (uri: string): Promise<string> => {
  const result = await ImageManipulator.manipulateAsync(
    uri,
    [
      {
        resize: {
          width: 200,
          height: 200,
        },
      },
    ],
    {
      compress: 0.7,
      format: ImageManipulator.SaveFormat.JPEG,
    }
  );

  return result.uri;
};

/**
 * Convert URI to Blob for upload
 */
const uriToBlob = async (uri: string): Promise<Blob> => {
  const response = await fetch(uri);
  return await response.blob();
};

/**
 * Upload exercise image to Firebase Storage
 */
export const uploadExerciseImage = async (
  userId: string,
  exerciseId: string,
  imageUri: string
): Promise<{ imageUrl: string; thumbnailUrl: string; imageSize: number }> => {
  const storage = getFirebaseStorage();

  // Compress image
  const compressed = await compressImage(imageUri);
  const imageBlob = await uriToBlob(compressed.uri);

  // Create thumbnail
  const thumbnailUri = await createThumbnail(imageUri);
  const thumbnailBlob = await uriToBlob(thumbnailUri);

  // Upload image
  const imageRef = ref(storage, `exercises/${userId}/${exerciseId}/image.jpg`);
  await uploadBytes(imageRef, imageBlob);
  const imageUrl = await getDownloadURL(imageRef);

  // Upload thumbnail
  const thumbnailRef = ref(storage, `exercises/${userId}/${exerciseId}/thumbnail.jpg`);
  await uploadBytes(thumbnailRef, thumbnailBlob);
  const thumbnailUrl = await getDownloadURL(thumbnailRef);

  return {
    imageUrl,
    thumbnailUrl,
    imageSize: imageBlob.size,
  };
};

/**
 * Upload exercise video to Firebase Storage
 */
export const uploadExerciseVideo = async (
  userId: string,
  exerciseId: string,
  videoUri: string
): Promise<{ videoUrl: string; videoSize: number }> => {
  const storage = getFirebaseStorage();

  // Convert video to blob
  const videoBlob = await uriToBlob(videoUri);

  // Check size limit (max 50MB for free tier)
  const maxSize = 50 * 1024 * 1024; // 50MB
  if (videoBlob.size > maxSize) {
    throw new Error('Video file is too large. Maximum size is 50MB.');
  }

  // Upload video
  const videoRef = ref(storage, `exercises/${userId}/${exerciseId}/video.mp4`);
  await uploadBytes(videoRef, videoBlob);
  const videoUrl = await getDownloadURL(videoRef);

  return {
    videoUrl,
    videoSize: videoBlob.size,
  };
};

/**
 * Delete exercise media from Firebase Storage
 */
export const deleteExerciseMedia = async (
  userId: string,
  exerciseId: string
): Promise<void> => {
  const storage = getFirebaseStorage();

  try {
    // Delete image
    const imageRef = ref(storage, `exercises/${userId}/${exerciseId}/image.jpg`);
    await deleteObject(imageRef);
  } catch (error) {
    console.log('Image not found or already deleted');
  }

  try {
    // Delete thumbnail
    const thumbnailRef = ref(storage, `exercises/${userId}/${exerciseId}/thumbnail.jpg`);
    await deleteObject(thumbnailRef);
  } catch (error) {
    console.log('Thumbnail not found or already deleted');
  }

  try {
    // Delete video
    const videoRef = ref(storage, `exercises/${userId}/${exerciseId}/video.mp4`);
    await deleteObject(videoRef);
  } catch (error) {
    console.log('Video not found or already deleted');
  }
};

/**
 * Upload user profile picture
 */
export const uploadProfilePicture = async (
  userId: string,
  imageUri: string
): Promise<{ imageUrl: string; imageSize: number }> => {
  const storage = getFirebaseStorage();

  // Compress image
  const compressed = await compressImage(imageUri, {
    maxWidth: 512,
    maxHeight: 512,
    quality: 0.8,
  });
  const imageBlob = await uriToBlob(compressed.uri);

  // Upload image
  const imageRef = ref(storage, `users/${userId}/profile.jpg`);
  await uploadBytes(imageRef, imageBlob);
  const imageUrl = await getDownloadURL(imageRef);

  return {
    imageUrl,
    imageSize: imageBlob.size,
  };
};

/**
 * Delete user profile picture
 */
export const deleteProfilePicture = async (userId: string): Promise<void> => {
  const storage = getFirebaseStorage();

  try {
    const imageRef = ref(storage, `users/${userId}/profile.jpg`);
    await deleteObject(imageRef);
  } catch (error) {
    console.log('Profile picture not found or already deleted');
  }
};

/**
 * Get storage usage for a user (estimate)
 */
export const estimateUserStorageUsage = async (
  userId: string,
  exerciseCount: number,
  avgImageSize: number = 500 * 1024, // 500KB
  avgVideoSize: number = 10 * 1024 * 1024 // 10MB
): Promise<{ totalBytes: number; totalMB: number }> => {
  // This is an estimate since Firebase Storage doesn't provide easy usage stats
  const estimatedBytes = exerciseCount * (avgImageSize + avgVideoSize);
  const estimatedMB = estimatedBytes / (1024 * 1024);

  return {
    totalBytes: estimatedBytes,
    totalMB: Math.round(estimatedMB * 100) / 100,
  };
};

