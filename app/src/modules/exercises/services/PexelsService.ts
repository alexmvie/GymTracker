/**
 * PexelsService - Integration with Pexels API for exercise videos and images
 */

const PEXELS_API_KEY = 'V7XMagteMM8qPxED9ETGogh4FDTtY2xNM8GYSlEFynxsThmZoaPiOVYY';
const PEXELS_API_BASE = 'https://api.pexels.com';

/**
 * Pexels Video interface
 */
export interface PexelsVideo {
   id: number;
   width: number;
   height: number;
   duration: number;
   image: string; // thumbnail
   video_files: Array<{
      id: number;
      quality: string;
      file_type: string;
      width: number;
      height: number;
      link: string;
   }>;
   video_pictures: Array<{
      id: number;
      picture: string;
      nr: number;
   }>;
}

/**
 * Pexels Photo interface
 */
export interface PexelsPhoto {
   id: number;
   width: number;
   height: number;
   url: string;
   photographer: string;
   src: {
      original: string;
      large2x: string;
      large: string;
      medium: string;
      small: string;
      portrait: string;
      landscape: string;
      tiny: string;
   };
}

/**
 * Search videos on Pexels
 */
export const searchPexelsVideos = async (query: string, perPage: number = 5): Promise<PexelsVideo[]> => {
   try {
      const response = await fetch(`${PEXELS_API_BASE}/videos/search?query=${encodeURIComponent(query)}&per_page=${perPage}`, {
         headers: {
            Authorization: PEXELS_API_KEY,
         },
      });

      if (!response.ok) {
         throw new Error(`Pexels API error: ${response.status}`);
      }

      const data = await response.json();
      return data.videos || [];
   } catch (error) {
      console.error('Error searching Pexels videos:', error);
      return [];
   }
};

/**
 * Search photos on Pexels
 */
export const searchPexelsPhotos = async (query: string, perPage: number = 5): Promise<PexelsPhoto[]> => {
   try {
      const response = await fetch(`${PEXELS_API_BASE}/v1/search?query=${encodeURIComponent(query)}&per_page=${perPage}`, {
         headers: {
            Authorization: PEXELS_API_KEY,
         },
      });

      if (!response.ok) {
         throw new Error(`Pexels API error: ${response.status}`);
      }

      const data = await response.json();
      return data.photos || [];
   } catch (error) {
      console.error('Error searching Pexels photos:', error);
      return [];
   }
};

/**
 * Get video by ID
 */
export const getPexelsVideoById = async (videoId: string): Promise<PexelsVideo | null> => {
   try {
      const response = await fetch(`${PEXELS_API_BASE}/videos/videos/${videoId}`, {
         headers: {
            Authorization: PEXELS_API_KEY,
         },
      });

      if (!response.ok) {
         throw new Error(`Pexels API error: ${response.status}`);
      }

      return await response.json();
   } catch (error) {
      console.error('Error fetching Pexels video:', error);
      return null;
   }
};

/**
 * Get photo by ID
 */
export const getPexelsPhotoById = async (photoId: string): Promise<PexelsPhoto | null> => {
   try {
      const response = await fetch(`${PEXELS_API_BASE}/v1/photos/${photoId}`, {
         headers: {
            Authorization: PEXELS_API_KEY,
         },
      });

      if (!response.ok) {
         throw new Error(`Pexels API error: ${response.status}`);
      }

      return await response.json();
   } catch (error) {
      console.error('Error fetching Pexels photo:', error);
      return null;
   }
};

/**
 * Get best quality video URL from Pexels video
 */
export const getBestVideoUrl = (video: PexelsVideo, maxWidth: number = 1280): string => {
   // Filter by max width and sort by quality
   const suitableFiles = video.video_files.filter((file) => file.width <= maxWidth).sort((a, b) => b.width - a.width);

   return suitableFiles[0]?.link || video.video_files[0]?.link || '';
};

/**
 * Get thumbnail URL from Pexels video
 */
export const getVideoThumbnail = (video: PexelsVideo): string => {
   return video.video_pictures[0]?.picture || video.image;
};

/**
 * Get medium size photo URL
 */
export const getMediumPhotoUrl = (photo: PexelsPhoto): string => {
   return photo.src.medium;
};

/**
 * Get thumbnail photo URL
 */
export const getPhotoThumbnail = (photo: PexelsPhoto): string => {
   return photo.src.small;
};

/**
 * Search for exercise-specific videos with common exercise terms
 */
export const searchExerciseVideo = async (exerciseName: string, perPage: number = 15): Promise<PexelsVideo[]> => {
   // Add "exercise" or "workout" to improve results
   const queries = [`${exerciseName} exercise`, `${exerciseName} workout`, exerciseName];

   // Try each query until we get results
   for (const query of queries) {
      const results = await searchPexelsVideos(query, perPage);
      if (results.length > 0) {
         return results;
      }
   }

   return [];
};

/**
 * Common exercise search queries for pre-populating library
 */
export const COMMON_EXERCISES = [
   'bench press',
   'squat',
   'deadlift',
   'pull up',
   'push up',
   'plank',
   'burpee',
   'jumping jacks',
   'mountain climbers',
   'lunges',
   'bicep curl',
   'tricep dip',
   'shoulder press',
   'lat pulldown',
   'leg press',
   'calf raise',
   'sit up',
   'crunch',
   'russian twist',
   'kettlebell swing',
];

/**
 * Pre-populate exercise library with Pexels videos
 */
export const prePopulateExerciseLibrary = async (): Promise<Array<{ name: string; video: PexelsVideo }>> => {
   const results: Array<{ name: string; video: PexelsVideo }> = [];

   for (const exerciseName of COMMON_EXERCISES) {
      const videos = await searchExerciseVideo(exerciseName);
      if (videos.length > 0) {
         results.push({
            name: exerciseName,
            video: videos[0],
         });
      }
      // Add small delay to avoid rate limiting
      await new Promise((resolve) => setTimeout(resolve, 200));
   }

   return results;
};
