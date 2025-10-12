/**
 * usePexels - React hook for Pexels API integration
 */

import { useState } from 'react';
import * as PexelsService from '../services/PexelsService';
import { PexelsVideo, PexelsPhoto } from '../services/PexelsService';

export const usePexels = () => {
  const [videos, setVideos] = useState<PexelsVideo[]>([]);
  const [photos, setPhotos] = useState<PexelsPhoto[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchVideos = async (query: string, perPage: number = 5) => {
    setIsLoading(true);
    setError(null);

    try {
      const results = await PexelsService.searchPexelsVideos(query, perPage);
      setVideos(results);
      return results;
    } catch (err: any) {
      setError(err.message);
      return [];
    } finally {
      setIsLoading(false);
    }
  };

  const searchPhotos = async (query: string, perPage: number = 5) => {
    setIsLoading(true);
    setError(null);

    try {
      const results = await PexelsService.searchPexelsPhotos(query, perPage);
      setPhotos(results);
      return results;
    } catch (err: any) {
      setError(err.message);
      return [];
    } finally {
      setIsLoading(false);
    }
  };

  const searchExerciseVideo = async (exerciseName: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const results = await PexelsService.searchExerciseVideo(exerciseName);
      setVideos(results);
      return results;
    } catch (err: any) {
      setError(err.message);
      return [];
    } finally {
      setIsLoading(false);
    }
  };

  const getVideoById = async (videoId: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const video = await PexelsService.getPexelsVideoById(videoId);
      return video;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const getPhotoById = async (photoId: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const photo = await PexelsService.getPexelsPhotoById(photoId);
      return photo;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    videos,
    photos,
    isLoading,
    error,
    searchVideos,
    searchPhotos,
    searchExerciseVideo,
    getVideoById,
    getPhotoById,
  };
};

