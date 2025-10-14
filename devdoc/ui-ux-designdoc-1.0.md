# GymTracker - UI/UX Design Document v1.0

**Version:** 1.0  
**Date:** October 12, 2025  
**Designer Reference:** UI/UX Design Specifications  
**Repository:** https://github.com/alexmvie/GymTracker  
**Platform:** React Native (iOS & Android)

---

## 1. Design Philosophy

### Core Principles

**🎯 Simplicity First**

-  Clean, uncluttered interfaces
-  One primary action per screen
-  Progressive disclosure of advanced features

**💪 Workout-Focused**

-  Large, tappable controls for gym use
-  High contrast for outdoor/bright environments
-  Minimal text input during workouts

**👥 Couple-Friendly**

-  Clear visual distinction between user/partner exercises
-  Easy switching between profiles
-  Shared progress visibility

**⚡ Performance**

-  Instant feedback on all interactions
-  Smooth animations (60fps)
-  Offline-first design

---

## 2. Color System

### Primary Palette

```
Primary Blue:     #007AFF  (iOS system blue)
Success Green:    #34C759  (completed sets, achievements)
Warning Orange:   #FF9500  (rest timers, warnings)
Error Red:        #FF3B30  (failed sets, errors)
```

### Workout Type Colors

```
⏱️  Tabata:       #FF6B6B  (Red - high intensity)
🔥  HIIT:         #FF8C42  (Orange - intense)
💪  Sets:         #4ECDC4  (Teal - strength)
📈  Pyramid:      #95E1D3  (Light teal - progressive)
💎  Diamond:      #FFD93D  (Gold - premium method)
🏃  AMRAP:        #6BCF7F  (Green - endurance)
⏰  EMOM:         #A8E6CF  (Light green - timed)
⏳  Timed:        #B4A7D6  (Purple - holds)
```

### Neutral Palette

```
Background:       #FFFFFF  (Light mode)
Background Dark:  #000000  (Dark mode)
Card Background:  #F2F2F7  (Light mode)
Card Dark:        #1C1C1E  (Dark mode)
Text Primary:     #000000  (Light mode) / #FFFFFF (Dark mode)
Text Secondary:   #8E8E93  (Both modes)
Border:           #E5E5EA  (Light mode) / #38383A (Dark mode)
```

---

## 3. Typography

### Font Family

-  **iOS:** SF Pro (System default)
-  **Android:** Roboto (System default)

### Type Scale

```
Hero:         48px / Bold    (Workout timers)
H1:           34px / Bold    (Screen titles)
H2:           28px / Semibold (Section headers)
H3:           22px / Semibold (Card titles)
Body Large:   17px / Regular  (Primary content)
Body:         15px / Regular  (Secondary content)
Caption:      13px / Regular  (Metadata, timestamps)
Button:       17px / Semibold (Action buttons)
```

---

## 4. Spacing System

### Base Unit: 8px

```
XXS:  4px   (Tight spacing, badges)
XS:   8px   (Compact lists)
S:    12px  (Form fields)
M:    16px  (Default spacing)
L:    24px  (Section spacing)
XL:   32px  (Screen margins)
XXL:  48px  (Major sections)
```

---

## 5. Component Library

### 5.1 Buttons

#### Primary Button

```
Height:       48px
Padding:      16px horizontal
Border Radius: 12px
Background:   Primary Blue (#007AFF)
Text:         White, 17px Semibold
Shadow:       0px 2px 8px rgba(0, 122, 255, 0.3)

States:
- Default:    100% opacity
- Pressed:    80% opacity
- Disabled:   40% opacity, gray background
```

#### Secondary Button

```
Height:       48px
Padding:      16px horizontal
Border Radius: 12px
Background:   Transparent
Border:       2px solid Primary Blue
Text:         Primary Blue, 17px Semibold

States:
- Default:    100% opacity
- Pressed:    Background: rgba(0, 122, 255, 0.1)
- Disabled:   40% opacity
```

#### Icon Button

```
Size:         44x44px (minimum tap target)
Border Radius: 22px (circular)
Background:   Card Background
Icon Size:    24x24px
Shadow:       0px 1px 4px rgba(0, 0, 0, 0.1)
```

### 5.2 Cards

#### Exercise Card

```
Width:        100% - 32px margin
Padding:      16px
Border Radius: 16px
Background:   Card Background
Shadow:       0px 2px 8px rgba(0, 0, 0, 0.08)

Layout:
┌─────────────────────────────────┐
│ [Icon] Exercise Name      [•••] │
│ Muscle Groups • Equipment       │
│ ─────────────────────────────── │
│ [Thumbnail/Video Preview]       │
│ ─────────────────────────────── │
│ 3 sets • 12 reps • 60kg         │
└─────────────────────────────────┘
```

#### Workout Type Badge

```
Height:       28px
Padding:      8px horizontal
Border Radius: 14px
Background:   Workout type color (20% opacity)
Text:         Workout type color, 13px Semibold
Icon:         16x16px, left aligned

Example: [⏱️ Tabata] [💪 Sets] [💎 Diamond]
```

### 5.3 Input Fields

#### Text Input

```
Height:       48px
Padding:      12px horizontal
Border Radius: 12px
Border:       1px solid Border color
Background:   Card Background
Text:         17px Regular
Placeholder:  Text Secondary

States:
- Default:    Border color
- Focused:    Primary Blue border, 2px
- Error:      Error Red border, 2px
```

#### Number Stepper

```
Layout:       [−] [Value] [+]
Height:       48px
Button Size:  48x48px
Border Radius: 12px
Background:   Card Background
Text:         22px Semibold (center)

Buttons:
- Size:       40x40px
- Icon:       24x24px
- Background: Primary Blue (10% opacity)
- Active:     Primary Blue (100%)
```

### 5.4 Timer Display

#### Large Timer (Active Workout)

```
Size:         280x280px (circular)
Border:       8px solid
Border Color: Workout type color
Background:   Gradient (type color 10% → 0%)
Text:         72px Bold (time)
Subtext:      17px Regular (label)

Progress Ring:
- Stroke:     8px
- Color:      Workout type color
- Animation:  Smooth countdown
```

#### Compact Timer (Rest)

```
Size:         120x120px (circular)
Border:       4px solid Warning Orange
Text:         34px Bold
Label:        "Rest" 15px Regular
```

---

## 6. Screen Layouts

### 6.1 Home Screen

```
┌─────────────────────────────────────┐
│ ☰  GymTracker            [Profile]  │ Header (64px)
├─────────────────────────────────────┤
│                                     │
│ 👋 Welcome back, Alex!              │ Greeting (80px)
│ Ready for today's workout?          │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ 📅 Today's Workout              │ │ Quick Action Card
│ │ Tuesday Full Body Mix           │ │ (120px)
│ │                                 │ │
│ │ [Start Workout →]               │ │
│ └─────────────────────────────────┘ │
│                                     │
│ Quick Actions                       │ Section Header
│ ┌──────┐ ┌──────┐ ┌──────┐         │
│ │  💪  │ │  📊  │ │  ⭐  │         │ Icon Buttons
│ │ New  │ │Stats │ │Favs │         │ (3 columns)
│ └──────┘ └──────┘ └──────┘         │
│                                     │
│ Recent Workouts                     │ Section Header
│ ┌─────────────────────────────────┐ │
│ │ Monday Upper Body               │ │
│ │ 45 min • 8 exercises            │ │ Workout Cards
│ │ ✓ Completed                     │ │ (Scrollable)
│ └─────────────────────────────────┘ │
│ ┌─────────────────────────────────┐ │
│ │ Friday Legs & Core              │ │
│ │ 60 min • 10 exercises           │ │
│ │ ✓ Completed                     │ │
│ └─────────────────────────────────┘ │
│                                     │
└─────────────────────────────────────┘
│ [Home] [Workouts] [Exercises] [+]  │ Tab Bar (80px)
└─────────────────────────────────────┘
```

### 6.2 Exercise Library Screen

```
┌─────────────────────────────────────┐
│ ← Exercises              [Filter]   │ Header
├─────────────────────────────────────┤
│ 🔍 Search exercises...              │ Search Bar (56px)
├─────────────────────────────────────┤
│ [All] [Chest] [Back] [Legs] [Arms]  │ Filter Chips
│                                     │ (Horizontal scroll)
├─────────────────────────────────────┤
│ ┌─────────────────────────────────┐ │
│ │ 💪 Bench Press          [⭐]    │ │
│ │ Chest, Triceps • Barbell        │ │
│ │ ┌─────────────┐                 │ │ Exercise Card
│ │ │   [Video]   │ Intermediate    │ │ with thumbnail
│ │ └─────────────┘ 3 sets • 12 reps│ │
│ └─────────────────────────────────┘ │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ 🏃 Squats               [⭐]    │ │
│ │ Quads, Glutes • Barbell         │ │
│ │ ┌─────────────┐                 │ │
│ │ │   [Video]   │ Beginner        │ │
│ │ └─────────────┘ 4 sets • 15 reps│ │
│ └─────────────────────────────────┘ │
│                                     │
└─────────────────────────────────────┘
│ [Home] [Workouts] [Exercises] [+]  │ Tab Bar
└─────────────────────────────────────┘
```

### 6.3 Create Exercise Screen

```
┌─────────────────────────────────────┐
│ ← New Exercise           [Save]     │ Header
├─────────────────────────────────────┤
│                                     │
│ Exercise Name *                     │
│ ┌─────────────────────────────────┐ │
│ │ Bench Press                     │ │ Text Input
│ └─────────────────────────────────┘ │
│                                     │
│ Muscle Groups *                     │
│ ┌───────┐ ┌───────┐ ┌───────┐     │
│ │Chest ✓│ │ Back  │ │Shoulders│   │ Multi-select
│ └───────┘ └───────┘ └───────┘     │ Chips
│ ┌───────┐ ┌───────┐               │
│ │Triceps│ │ Biceps│               │
│ └───────┘ └───────┘               │
│                                     │
│ Equipment                           │
│ ┌─────────────────────────────────┐ │
│ │ Barbell                    ▼    │ │ Dropdown
│ └─────────────────────────────────┘ │
│                                     │
│ Difficulty                          │
│ ┌──────────┐ ┌──────────┐ ┌──────┐│
│ │Beginner  │ │Intermediate│ │Advanced││ Radio
│ └──────────┘ └──────────┘ └──────┘│ Buttons
│                                     │
│ Exercise Video                      │
│ ┌─────────────────────────────────┐ │
│ │                                 │ │
│ │     [📹 Search Pexels]          │ │ Video
│ │                                 │ │ Selector
│ │  or [📁 Upload Custom Video]    │ │
│ │                                 │ │
│ └─────────────────────────────────┘ │
│                                     │
│ Instructions (Optional)             │
│ ┌─────────────────────────────────┐ │
│ │ Lower the bar to chest...       │ │ Text Area
│ │                                 │ │
│ └─────────────────────────────────┘ │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │      Create Exercise            │ │ Primary
│ └─────────────────────────────────┘ │ Button
│                                     │
└─────────────────────────────────────┘
```

### 6.4 Workout Builder Screen

```
┌─────────────────────────────────────┐
│ ← New Workout            [Save]     │ Header
├─────────────────────────────────────┤
│ Workout Name *                      │
│ ┌─────────────────────────────────┐ │
│ │ Tuesday Full Body Mix           │ │
│ └─────────────────────────────────┘ │
│                                     │
│ Difficulty: [Easy][Medium✓][Hard]   │
│ Duration: [60] minutes              │
│                                     │
│ Exercises (3)                       │
│ ┌─────────────────────────────────┐ │
│ │ ≡ 1. Bench Press        [⋮]    │ │
│ │    💎 Diamond • 7 sets          │ │ Draggable
│ │    User only                    │ │ Exercise
│ └─────────────────────────────────┘ │ Cards
│ ┌─────────────────────────────────┐ │
│ │ ≡ 2. Squats             [⋮]    │ │
│ │    💪 Sets • 3×12 @ 100kg       │ │
│ │    Both                         │ │
│ └─────────────────────────────────┘ │
│ ┌─────────────────────────────────┐ │
│ │ ≡ 3. Burpees            [⋮]    │ │
│ │    🔥 HIIT • 6 rounds           │ │
│ │    Both                         │ │
│ └─────────────────────────────────┘ │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │      + Add Exercise             │ │ Add Button
│ └─────────────────────────────────┘ │
│                                     │
└─────────────────────────────────────┘
```

### 6.5 Add Exercise to Workout Modal

```
┌─────────────────────────────────────┐
│ Add Exercise                  [✕]   │ Modal Header
├─────────────────────────────────────┤
│ 🔍 Search exercises...              │ Search
├─────────────────────────────────────┤
│ ┌─────────────────────────────────┐ │
│ │ ☑ Bench Press                   │ │
│ │   Chest, Triceps • Barbell      │ │ Selectable
│ └─────────────────────────────────┘ │ Exercise
│ ┌─────────────────────────────────┐ │ List
│ │ ☐ Squats                        │ │
│ │   Quads, Glutes • Barbell       │ │
│ └─────────────────────────────────┘ │
│                                     │
│ ─────────────────────────────────── │
│                                     │
│ Workout Type *                      │
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐│
│ │⏱️ Tab││🔥HIIT││💪Sets││📈Pyr ││ Type
│ └──────┘ └──────┘ └──────┘ └──────┘│ Selector
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐│ (Grid)
│ │💎Diam││🏃AMRAP││⏰EMOM││⏳Time││
│ └──────┘ └──────┘ └──────┘ └──────┘│
│                                     │
│ 💎 Diamond Settings                 │
│ ┌─────────────────────────────────┐ │
│ │ Sets:          [7]         [±]  │ │
│ │ Start Weight:  [80] kg     [±]  │ │ Type-specific
│ │ End Weight:    [60] kg     [±]  │ │ Settings
│ │ Start Reps:    [6]         [±]  │ │
│ │ Peak Reps:     [15]        [±]  │ │
│ │ Rest:          [90] sec    [±]  │ │
│ └─────────────────────────────────┘ │
│                                     │
│ Assigned To                         │
│ ┌──────────┐ ┌──────────┐ ┌──────┐ │
│ │  User ✓  │ │ Partner  │ │ Both │ │ Assignment
│ └──────────┘ └──────────┘ └──────┘ │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │      Add to Workout             │ │ Primary
│ └─────────────────────────────────┘ │ Button
│                                     │
└─────────────────────────────────────┘
```

### 6.6 Live Workout Screen - Diamond Type

```
┌─────────────────────────────────────┐
│ ← Tuesday Full Body Mix             │ Header
├─────────────────────────────────────┤
│                                     │
│ Exercise 2 of 7                     │ Progress
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │ Bar (28%)
│                                     │
│ 💎 Bench Press                      │ Exercise
│ Diamond • User                      │ Info
│                                     │
│        ┌─────────────────┐          │
│        │                 │          │
│        │   Set 3 of 7    │          │
│        │                 │          │
│        │   10 reps       │          │ Large
│        │   @ 70 kg       │          │ Display
│        │                 │          │
│        │  ━━━━━━━━━━━━  │          │ Diamond
│        │  ●●●○○○○        │          │ Progress
│        │                 │          │
│        └─────────────────┘          │
│                                     │
│ Diamond Progress:                   │
│ ┌─┬─┬─┬─┬─┬─┬─┐                    │
│ │✓│✓│●│ │ │ │ │                    │ Visual
│ └─┴─┴─┴─┴─┴─┴─┘                    │ Progress
│ 6  8  10 15 10 8  6  (reps)        │
│ 80 75 70 60 70 75 80 (kg)          │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │      ✓ Complete Set             │ │ Primary
│ └─────────────────────────────────┘ │ Action
│                                     │
│ [Skip Exercise]  [Pause Workout]    │ Secondary
│                                     │ Actions
└─────────────────────────────────────┘
```

### 6.7 Live Workout Screen - Tabata Type

```
┌─────────────────────────────────────┐
│ ← Tuesday Full Body Mix             │ Header
├─────────────────────────────────────┤
│                                     │
│ Exercise 1 of 7                     │ Progress
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │ Bar (14%)
│                                     │
│ ⏱️ Jumping Jacks                    │ Exercise
│ Tabata • Both                       │ Info
│                                     │
│        ┌─────────────────┐          │
│        │                 │          │
│        │                 │          │
│        │      WORK       │          │
│        │                 │          │
│        │       15        │          │ Countdown
│        │                 │          │ Timer
│        │                 │          │ (Large)
│        │  Round 3 of 8   │          │
│        │                 │          │
│        │  ━━━━━━━━━━━━  │          │ Progress
│        │  ●●●○○○○○       │          │ Ring
│        │                 │          │
│        └─────────────────┘          │
│                                     │
│ Next: 10s Rest                      │ Next
│                                     │ Preview
│ ┌─────────────────────────────────┐ │
│ │      ⏸ Pause                    │ │ Pause
│ └─────────────────────────────────┘ │ Button
│                                     │
│ [Skip Round]     [End Exercise]     │ Secondary
│                                     │ Actions
└─────────────────────────────────────┘
```

### 6.8 Rest Timer Screen

```
┌─────────────────────────────────────┐
│                                     │
│                                     │
│        ┌─────────────────┐          │
│        │                 │          │
│        │                 │          │
│        │      REST       │          │
│        │                 │          │
│        │       45        │          │ Rest
│        │                 │          │ Timer
│        │                 │          │
│        │  ━━━━━━━━━━━━  │          │
│        │                 │          │
│        └─────────────────┘          │
│                                     │
│ Next: Squats                        │ Next
│ 💪 Sets • 3×12 @ 100kg              │ Exercise
│                                     │ Preview
│ ┌─────────────────────────────────┐ │
│ │      Skip Rest                  │ │ Skip
│ └─────────────────────────────────┘ │ Button
│                                     │
│ [+ 15s]  [+ 30s]  [+ 60s]          │ Add Time
│                                     │ Buttons
└─────────────────────────────────────┘
```

---

## 7. Interaction Patterns

### 7.1 Gestures

**Swipe Actions on Cards**

```
← Swipe Left:  Delete (Red background)
→ Swipe Right: Favorite (Yellow background)
```

**Drag & Drop**

```
Long press + drag: Reorder exercises in workout
Visual feedback: Card lifts with shadow
Drop zones: Highlighted with dashed border
```

**Pull to Refresh**

```
Pull down on lists: Refresh data
Spinner: iOS-style activity indicator
Haptic feedback: Light impact on trigger
```

### 7.2 Animations

**Screen Transitions**

```
Duration: 300ms
Easing: ease-in-out
Type: Slide from right (push), Slide to right (pop)
```

**Button Press**

```
Duration: 150ms
Scale: 0.95 (pressed state)
Opacity: 0.8 (pressed state)
```

**Timer Countdown**

```
Duration: 1000ms per second
Easing: linear
Progress ring: Smooth circular animation
Number change: Fade transition
```

**Card Appearance**

```
Duration: 400ms
Easing: ease-out
Type: Fade in + slide up (20px)
Stagger: 50ms delay between cards
```

### 7.3 Haptic Feedback

```
Light Impact:   Button taps, selections
Medium Impact:  Set completion, timer start
Heavy Impact:   Workout completion, achievements
Success:        Exercise completed
Warning:        Rest timer ending (5s remaining)
Error:          Invalid input, failed action
```

---

## 8. Responsive Design

### Screen Sizes

**Small Phones (iPhone SE, 375×667)**

-  Single column layouts
-  Compact spacing (8px base)
-  Smaller timer (240×240px)
-  Bottom sheet modals

**Standard Phones (iPhone 14, 390×844)**

-  Default design target
-  Standard spacing (16px base)
-  Standard timer (280×280px)
-  Full-screen modals

**Large Phones (iPhone 14 Pro Max, 430×932)**

-  Wider cards with more content
-  Increased spacing (20px base)
-  Larger timer (320×320px)
-  Side-by-side layouts where appropriate

**Tablets (iPad, 768×1024)**

-  Two-column layouts
-  Master-detail views
-  Floating modals (not full-screen)
-  Larger touch targets (56px minimum)

---

## 9. Accessibility

### WCAG 2.1 AA Compliance

**Color Contrast**

```
Text on Background:     4.5:1 minimum
Large Text (18px+):     3:1 minimum
Interactive Elements:   3:1 minimum
```

**Touch Targets**

```
Minimum Size:   44×44px (iOS), 48×48px (Android)
Spacing:        8px minimum between targets
```

**Screen Reader Support**

```
All images:     Alt text descriptions
All buttons:    Accessible labels
Form fields:    Associated labels
Timers:         Live region announcements
```

**Dynamic Type**

```
Support iOS Dynamic Type (up to 200%)
Support Android Font Scaling
Maintain layout integrity at all sizes
```

**Reduced Motion**

```
Respect system preference
Disable animations when enabled
Use fade transitions instead
Maintain functionality
```

---

## 10. Dark Mode

### Color Adaptations

```
Background:       #000000
Card Background:  #1C1C1E
Text Primary:     #FFFFFF
Text Secondary:   #8E8E93
Border:           #38383A

Workout Type Colors: Same (already vibrant)
Primary Blue:        #0A84FF (slightly brighter)
Success Green:       #30D158 (slightly brighter)
```

### Design Considerations

-  Increase contrast for readability
-  Use darker shadows (0px 2px 8px rgba(0, 0, 0, 0.5))
-  Maintain color coding for workout types
-  Test in bright outdoor conditions
-  Ensure timer visibility in all lighting

---

## 11. Loading States

### Skeleton Screens

```
┌─────────────────────────────────┐
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓  │
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓  │
│ ─────────────────────────────── │
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓  │
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓  │
└─────────────────────────────────┘

Animation: Shimmer effect (left to right)
Duration: 1.5s loop
Color: Card background → lighter → card background
```

### Progress Indicators

**Spinner (Indeterminate)**

```
Size: 32×32px
Color: Primary Blue
Style: iOS-style activity indicator
Use: Initial load, background sync
```

**Progress Bar (Determinate)**

```
Height: 4px
Color: Primary Blue
Background: Border color
Use: File uploads, data sync
```

---

## 12. Empty States

### No Exercises

```
┌─────────────────────────────────┐
│                                 │
│         🏋️                      │
│                                 │
│    No Exercises Yet             │
│                                 │
│    Start building your library  │
│    by adding your first         │
│    exercise!                    │
│                                 │
│ ┌─────────────────────────────┐ │
│ │    + Add Exercise           │ │
│ └─────────────────────────────┘ │
│                                 │
└─────────────────────────────────┘
```

### No Workouts

```
┌─────────────────────────────────┐
│                                 │
│         💪                      │
│                                 │
│    No Workouts Yet              │
│                                 │
│    Create your first workout    │
│    to get started!              │
│                                 │
│ ┌─────────────────────────────┐ │
│ │    + Create Workout         │ │
│ └─────────────────────────────┘ │
│                                 │
└─────────────────────────────────┘
```

---

## 13. Error States

### Network Error

```
┌─────────────────────────────────┐
│                                 │
│         📡                      │
│                                 │
│    Connection Lost              │
│                                 │
│    Check your internet          │
│    connection and try again     │
│                                 │
│ ┌─────────────────────────────┐ │
│ │    Try Again                │ │
│ └─────────────────────────────┘ │
│                                 │
└─────────────────────────────────┘
```

### Form Validation Error

```
┌─────────────────────────────────┐
│ Exercise Name *                 │
│ ┌─────────────────────────────┐ │
│ │                             │ │ ← Red border
│ └─────────────────────────────┘ │
│ ⚠️ Exercise name is required    │ ← Error message
└─────────────────────────────────┘
```

---

## 14. Success States

### Exercise Created

```
Toast Notification (Bottom):
┌─────────────────────────────────┐
│ ✓ Exercise created successfully │
└─────────────────────────────────┘

Duration: 3 seconds
Position: Bottom, 16px from edge
Background: Success Green
Text: White
Animation: Slide up + fade in/out
```

### Workout Completed

```
Full Screen Celebration:
┌─────────────────────────────────┐
│                                 │
│         🎉                      │
│                                 │
│    Workout Complete!            │
│                                 │
│    Tuesday Full Body Mix        │
│    60 minutes • 7 exercises     │
│                                 │
│    Great job, Alex! 💪          │
│                                 │
│ ┌─────────────────────────────┐ │
│ │    View Summary             │ │
│ └─────────────────────────────┘ │
│                                 │
│ [Done]                          │
│                                 │
└─────────────────────────────────┘

Confetti animation
Haptic success feedback
```

---

## 15. Design Assets Needed

### Icons (24×24px, SVG)

**Workout Types**

-  ⏱️ Tabata icon
-  🔥 HIIT icon
-  💪 Sets icon
-  📈 Pyramid icon
-  💎 Diamond icon
-  🏃 AMRAP icon
-  ⏰ EMOM icon
-  ⏳ Timed icon

**Muscle Groups**

-  Chest, Back, Shoulders, Arms, Legs, Core, Cardio

**Equipment**

-  Barbell, Dumbbell, Kettlebell, Machine, Cable, Bodyweight

**Actions**

-  Play, Pause, Stop, Skip, Add, Edit, Delete, Favorite, Share

### Illustrations

-  Empty state illustrations (exercises, workouts, stats)
-  Celebration/success illustrations
-  Error state illustrations
-  Onboarding illustrations

### Video Thumbnails

-  Pexels API integration for exercise videos
-  Custom upload support
-  Thumbnail generation (200×200px)

---

## 16. Implementation Notes

### React Native Components

```typescript
// Use native components for performance
import { View, Text, ScrollView, FlatList } from 'react-native';

// Use React Native Reanimated for smooth animations
import Animated from 'react-native-reanimated';

// Use React Native Gesture Handler for gestures
import { GestureDetector } from 'react-native-gesture-handler';

// Use Expo AV for video playback
import { Video } from 'expo-av';
```

### Performance Optimization

-  Use `FlatList` for long lists (virtualization)
-  Implement `React.memo` for expensive components
-  Use `useMemo` and `useCallback` hooks
-  Lazy load images and videos
-  Cache Pexels video data locally
-  Optimize re-renders with proper state management

### Testing Checklist

-  [ ] Test on iPhone SE (small screen)
-  [ ] Test on iPhone 14 Pro Max (large screen)
-  [ ] Test on iPad (tablet)
-  [ ] Test in bright sunlight (outdoor visibility)
-  [ ] Test with VoiceOver enabled
-  [ ] Test with Dynamic Type at 200%
-  [ ] Test with Reduced Motion enabled
-  [ ] Test in Dark Mode
-  [ ] Test offline functionality
-  [ ] Test with slow network (3G)

---

## 17. Future Enhancements

### Phase 2 Features

-  **Social Sharing:** Share workouts with friends
-  **Progress Photos:** Before/after photo tracking
-  **Apple Health Integration:** Sync workout data
-  **Apple Watch App:** Control workouts from watch
-  **Workout Templates:** Pre-built workout programs
-  **Exercise Form Videos:** Detailed technique guides

### Phase 3 Features

-  **AI Coach:** Personalized workout recommendations
-  **Voice Commands:** Hands-free workout control
-  **AR Form Check:** Camera-based form analysis
-  **Community:** Share and discover workouts
-  **Challenges:** Compete with friends
-  **Achievements:** Gamification and badges

---

**End of UI/UX Design Document v1.0**

For questions or clarifications, contact: alexandermastny@gmail.com
