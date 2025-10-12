# GymTracker - Enhanced Workout Types Plan v1.1

**Version:** 1.1  
**Date:** October 12, 2025  
**Author:** Alex & Augment AI  
**Repository:** https://github.com/alexmvie/GymTracker

---

## Changes from v1.0

### Major Enhancement: Flexible Workout Types Per Exercise

**Problem Solved:**

-  v1.0 assumed all exercises in a workout follow the same Tabata settings
-  Real-world training mixes different workout types (Tabata, regular sets, pyramids, etc.)

**Solution:**

-  Each exercise in a workout can have its own workout type
-  Support for 8 different workout types: Tabata, Sets, HIIT, AMRAP, EMOM, Timed, Pyramid, Diamond

---

## Enhanced Data Models

### 1. Updated Workout Interface

```typescript
// workouts collection
interface Workout {
   id: string;
   userId: string;
   familyId?: string;
   name: string;
   description?: string;
   difficulty: 'easy' | 'medium' | 'hard';
   estimatedDuration: number; // minutes
   exercises: WorkoutExercise[]; // ✨ Changed from Array<SingleExercise | PairedExercise>
   tags: string[];
   isTemplate: boolean;
   scheduledFor?: Timestamp;
   createdAt: Timestamp;
   updatedAt: Timestamp;
}
```

### 2. New WorkoutExercise Interface

```typescript
// Each exercise in a workout with flexible workout types
interface WorkoutExercise {
   id: string;
   exerciseId: string; // Reference to Exercise in exercises collection
   order: number; // Display order in workout
   workoutType: 'tabata' | 'hiit' | 'sets' | 'pyramid' | 'diamond' | 'amrap' | 'emom' | 'timed';

   // For couples: who performs this exercise?
   assignedTo?: 'user' | 'partner' | 'both';

   // Type-specific settings (only one will be populated based on workoutType)
   tabataSettings?: TabataSettings;
   hiitSettings?: HiitSettings;
   setsSettings?: SetsSettings;
   pyramidSettings?: PyramidSettings;
   diamondSettings?: DiamondSettings;
   amrapSettings?: AmrapSettings;
   emomSettings?: EmomSettings;
   timedSettings?: TimedSettings;

   notes?: string;
}
```

### 3. Workout Type Settings

```typescript
// ⏱️ TABATA - Classic 20s/10s intervals
interface TabataSettings {
   workTime: number; // seconds (typically 20)
   restTime: number; // seconds (typically 10)
   rounds: number; // (typically 8)
   restBetweenExercises?: number; // seconds
}

// 🔥 HIIT - Flexible high-intensity intervals
interface HiitSettings {
   workTime: number; // seconds (e.g., 30, 40, 45)
   restTime: number; // seconds (e.g., 15, 20, 30)
   rounds: number; // (e.g., 6, 10, 12)
   restBetweenExercises?: number; // seconds
}

// 💪 SETS - Traditional strength training
interface SetsSettings {
   sets: number; // (e.g., 3, 4, 5)
   reps: number; // (e.g., 10, 15)
   restBetweenSets: number; // seconds (e.g., 60, 90)
   targetWeight?: number; // kg or lbs
   repsType: 'fixed' | 'range'; // e.g., "10" vs "8-12"
   repsMin?: number; // for range type
   repsMax?: number; // for range type
}

// 📈 PYRAMID - Ascending or descending weight/reps
interface PyramidSettings {
   direction: 'ascending' | 'descending';
   sets: number; // total sets (e.g., 5)
   startWeight: number; // kg/lbs
   weightIncrement: number; // increase per set (e.g., 5kg)
   startReps: number; // (e.g., 12)
   repsDecrement: number; // decrease per set (e.g., 2)
   restBetweenSets: number; // seconds

   // Example Ascending: 12@60kg, 10@65kg, 8@70kg, 6@75kg, 4@80kg
   // Example Descending: 4@80kg, 6@75kg, 8@70kg, 10@65kg, 12@60kg
}

// 💎 DIAMOND - Up-down pyramid (Alex's method!)
interface DiamondSettings {
   sets: number; // total sets (must be odd, e.g., 5, 7, 9)
   startWeight: number; // heaviest weight (e.g., 80kg)
   endWeight: number; // lightest weight at middle (e.g., 60kg)
   weightDecrement: number; // decrease going down (e.g., 5kg)
   startReps: number; // fewest reps at start (e.g., 6)
   peakReps: number; // most reps at middle (e.g., 15)
   restBetweenSets: number; // seconds

   // Example (7 sets):
   // Set 1: 6 reps @ 80kg  ⬇️ (heavy, low reps)
   // Set 2: 8 reps @ 75kg  ⬇️
   // Set 3: 10 reps @ 70kg ⬇️
   // Set 4: 15 reps @ 60kg 💎 (lightest, peak reps - middle)
   // Set 5: 10 reps @ 70kg ⬆️
   // Set 6: 8 reps @ 75kg  ⬆️
   // Set 7: 6 reps @ 80kg  ⬆️ (back to heavy)
}

// 🏃 AMRAP - As Many Reps As Possible
interface AmrapSettings {
   duration: number; // seconds
   targetReps?: number; // optional goal
}

// ⏰ EMOM - Every Minute On the Minute
interface EmomSettings {
   rounds: number; // how many minutes
   repsPerRound: number;
   targetWeight?: number;
}

// ⏳ TIMED - Hold exercises (plank, wall sit, etc.)
interface TimedSettings {
   duration: number; // seconds
   sets: number;
   restBetweenSets: number;
}
```

---

## Example: Real-World Mixed Workout

```typescript
const tuesdayWorkout: Workout = {
   id: 'workout-tuesday-001',
   userId: 'user-alex',
   familyId: 'family-alex-partner',
   name: 'Tuesday Full Body Mix',
   description: 'Combination of Tabata cardio, strength sets, and pyramid training',
   difficulty: 'medium',
   estimatedDuration: 60,
   exercises: [
      // 1️⃣ Warm-up: Tabata Jumping Jacks
      {
         id: 'we-1',
         exerciseId: 'ex-jumping-jacks',
         order: 1,
         workoutType: 'tabata',
         assignedTo: 'both',
         tabataSettings: {
            workTime: 20,
            restTime: 10,
            rounds: 8,
            restBetweenExercises: 60,
         },
         notes: 'Warm-up exercise',
      },

      // 2️⃣ Main: Diamond Bench Press (Alex's method!)
      {
         id: 'we-2',
         exerciseId: 'ex-bench-press',
         order: 2,
         workoutType: 'diamond',
         assignedTo: 'user',
         diamondSettings: {
            sets: 7,
            startWeight: 80,
            endWeight: 60,
            weightDecrement: 5,
            startReps: 6,
            peakReps: 15,
            restBetweenSets: 90,
         },
         notes: 'Focus on form, especially at peak reps',
      },

      // 3️⃣ Main: Regular Sets Squats
      {
         id: 'we-3',
         exerciseId: 'ex-squats',
         order: 3,
         workoutType: 'sets',
         assignedTo: 'both',
         setsSettings: {
            sets: 3,
            reps: 12,
            restBetweenSets: 60,
            targetWeight: 100,
            repsType: 'range',
            repsMin: 10,
            repsMax: 12,
         },
      },

      // 4️⃣ Cardio: HIIT Burpees
      {
         id: 'we-4',
         exerciseId: 'ex-burpees',
         order: 4,
         workoutType: 'hiit',
         assignedTo: 'both',
         hiitSettings: {
            workTime: 40,
            restTime: 20,
            rounds: 6,
            restBetweenExercises: 90,
         },
      },

      // 5️⃣ Strength: Pyramid Deadlifts
      {
         id: 'we-5',
         exerciseId: 'ex-deadlifts',
         order: 5,
         workoutType: 'pyramid',
         assignedTo: 'user',
         pyramidSettings: {
            direction: 'ascending',
            sets: 5,
            startWeight: 100,
            weightIncrement: 10,
            startReps: 12,
            repsDecrement: 2,
            restBetweenSets: 120,
         },
         notes: 'Ascending pyramid: 12@100, 10@110, 8@120, 6@130, 4@140',
      },

      // 6️⃣ Core: Timed Plank
      {
         id: 'we-6',
         exerciseId: 'ex-plank',
         order: 6,
         workoutType: 'timed',
         assignedTo: 'both',
         timedSettings: {
            duration: 60,
            sets: 3,
            restBetweenSets: 30,
         },
      },

      // 7️⃣ Finisher: AMRAP Push-ups
      {
         id: 'we-7',
         exerciseId: 'ex-pushups',
         order: 7,
         workoutType: 'amrap',
         assignedTo: 'both',
         amrapSettings: {
            duration: 120,
            targetReps: 50,
         },
         notes: 'Go for 50+ reps in 2 minutes!',
      },
   ],
   tags: ['full-body', 'mixed', 'strength', 'cardio'],
   isTemplate: true,
   createdAt: Timestamp.now(),
   updatedAt: Timestamp.now(),
};
```

---

## Benefits of This Design

✅ **Real-World Flexibility** - Mix any workout types in one session  
✅ **Scalable** - Easy to add new workout types in the future  
✅ **Type-Safe** - TypeScript ensures correct settings per type  
✅ **Couple-Friendly** - `assignedTo` field for partner workouts  
✅ **Clear Structure** - Each exercise has explicit settings  
✅ **Progressive Training** - Supports advanced methods (Diamond, Pyramid)

---

## UI/UX Implications

### Workout Builder Screen

1. **Add Exercise Flow:**

   -  Select exercise from library
   -  Choose workout type (dropdown with icons)
   -  Configure type-specific settings
   -  Assign to user/partner/both

2. **Visual Indicators:**
   -  Color coding by workout type
   -  Icons: ⏱️ Tabata, 🔥 HIIT, 💪 Sets, 📈 Pyramid, 💎 Diamond, etc.
   -  Preview of sets/rounds/duration

### Live Workout Screen

1. **Different Timer UIs:**

   -  **Tabata/HIIT:** Countdown timer with rounds progress
   -  **Sets:** Set counter (1/3, 2/3, 3/3) with rest timer
   -  **Pyramid/Diamond:** Visual progress bar showing position in pyramid
   -  **Timed:** Hold timer with visual feedback
   -  **AMRAP:** Count-up timer with rep counter

2. **Smart Transitions:**
   -  Auto-detect workout type change
   -  Show appropriate UI for next exercise
   -  Display rest time between different types

---

## Migration from v1.0

### Breaking Changes

-  `Workout.tabataSettings` removed (was global)
-  `Workout.exercises` type changed from `Array<SingleExercise | PairedExercise>` to `WorkoutExercise[]`

### Migration Strategy

```typescript
// Old v1.0 workout
const oldWorkout = {
  tabataSettings: { workTime: 20, restTime: 10, rounds: 8 },
  exercises: [...]
};

// New v1.1 workout
const newWorkout = {
  exercises: oldWorkout.exercises.map(ex => ({
    ...ex,
    workoutType: 'tabata',
    tabataSettings: oldWorkout.tabataSettings
  }))
};
```

---

## Media Storage Strategy

### Firebase Storage Limits

-  **Firestore:** 1 MB per document (don't store images/videos here!)
-  **Firebase Storage (Free):** 5 GB storage, 1 GB/day download
-  **Solution:** Store URLs in Firestore, files in Firebase Storage

### Updated Exercise Model with Media

```typescript
// exercises collection (Firestore)
interface Exercise {
   id: string;
   userId: string;
   familyId?: string;
   name: string;
   muscleGroups: string[];
   equipment?: string;
   difficulty: 'beginner' | 'intermediate' | 'advanced';
   instructions?: string;
   tips?: string;

   // 📸 Media Configuration (Hybrid Approach)
   media: {
      // Default: Pexels stock media (free, no storage cost)
      pexelsVideoId?: string;
      pexelsImageId?: string;
      pexelsQuery?: string; // e.g., "bench press exercise"

      // Custom: User's own media (Firebase Storage URLs)
      customImageUrl?: string; // URL to Firebase Storage
      customVideoUrl?: string; // URL to Firebase Storage
      customThumbnailUrl?: string; // Optimized thumbnail

      // Active source
      activeSource: 'pexels' | 'custom' | 'none';

      // Metadata
      imageSize?: number; // bytes
      videoSize?: number; // bytes
      videoDuration?: number; // seconds
   };

   isPublic: boolean;
   isFavorite: boolean;
   tags: string[];
   createdAt: Timestamp;
   updatedAt: Timestamp;
}
```

### Firebase Storage Structure

```
Firebase Storage:
/exercises/
  /{userId}/
    /{exerciseId}/
      /image.jpg          (original, max 1MB)
      /thumbnail.jpg      (optimized 200x200, ~50KB)
      /video.mp4          (max 30s, 720p, ~10MB)
      /video_thumb.jpg    (video thumbnail)

/users/
  /{userId}/
    /profile.jpg          (profile picture)
```

### Media Upload Flow

```typescript
// 1. User selects image/video
const imageFile = await pickImage();

// 2. Compress/optimize (reduce size)
const compressedImage = await compressImage(imageFile, {
   maxWidth: 1024,
   maxHeight: 1024,
   quality: 0.8,
});

// 3. Upload to Firebase Storage
const storageRef = ref(storage, `exercises/${userId}/${exerciseId}/image.jpg`);
await uploadBytes(storageRef, compressedImage);

// 4. Get download URL
const imageUrl = await getDownloadURL(storageRef);

// 5. Save URL to Firestore (just a string, tiny!)
await updateDoc(doc(firestore, 'exercises', exerciseId), {
   'media.customImageUrl': imageUrl,
   'media.activeSource': 'custom',
   'media.imageSize': compressedImage.size,
});
```

### Pexels API Integration

```typescript
// Search for exercise videos from Pexels (free!)
const searchPexelsVideos = async (query: string) => {
   const response = await fetch(`https://api.pexels.com/videos/search?query=${query}&per_page=5`, {
      headers: {
         Authorization: 'V7XMagteMM8qPxED9ETGogh4FDTtY2xNM8GYSlEFynxsThmZoaPiOVYY',
      },
   });
   return response.json();
};

// Save Pexels video reference (no storage cost!)
await updateDoc(doc(firestore, 'exercises', exerciseId), {
   'media.pexelsVideoId': '12345',
   'media.pexelsQuery': 'bench press',
   'media.activeSource': 'pexels',
});
```

### Cost Optimization Strategies

**Phase 1: Launch (Free)**

-  Use Pexels API for common exercises (80% of library)
-  Firebase Storage for custom exercises (20%)
-  Compress images to 200-500KB
-  Limit videos to 30 seconds, 720p (~10MB)

**Phase 2: Growth (Still Free)**

-  Lazy loading - only load media when needed
-  Local caching - cache downloaded media
-  Thumbnail generation - 50KB thumbnails for lists
-  Deduplication - share common exercise media

**Phase 3: Scale (If needed)**

-  Firebase Blaze Plan - pay-as-you-go ($0.026/GB storage)
-  User limits - max 10 custom videos per user
-  Cloudflare R2 - cheaper alternative ($0.015/GB)

### Storage Estimation

**Personal Use (You + Partner):**

-  50 exercises with images: 50 × 500KB = 25MB
-  10 exercises with videos: 10 × 10MB = 100MB
-  **Total: 125MB** ✅ Well under 5GB free tier!

**100 Users (Hybrid Approach):**

-  80% use Pexels (free): 0 MB
-  20% custom media: 100 users × 25MB = 2.5GB
-  **Total: 2.5GB** ✅ Under 5GB free tier!

---

## Next Steps

1. ✅ Update data models in codebase
2. ⏳ Implement workout type selector UI
3. ⏳ Build type-specific timer components
4. ⏳ Create workout builder with type support
5. ⏳ Add visual indicators and icons
6. ⏳ Test with real workout scenarios

---

**This design supports your real-world training needs while remaining flexible for future enhancements!** 🏋️💎
