/**
 * MainTabNavigator - Bottom tab navigation for authenticated users
 */

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

// Screens
import { DashboardScreen } from '../screens/DashboardScreen';
import { ExerciseLibraryScreen } from '../screens/ExerciseLibraryScreen';
import { ProfileScreen } from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

// Placeholder screens for now
const WorkoutsScreen = () => <Text>Workouts</Text>;
const ProgressScreen = () => <Text>Progress</Text>;

export const MainTabNavigator: React.FC = () => {
   return (
      <Tab.Navigator
         screenOptions={{
            headerShown: true,
            tabBarActiveTintColor: '#007AFF',
            tabBarInactiveTintColor: '#8E8E93',
            tabBarStyle: {
               backgroundColor: '#FFFFFF',
               borderTopWidth: 1,
               borderTopColor: '#E5E5EA',
               paddingBottom: 5,
               paddingTop: 5,
               height: 60,
            },
            tabBarLabelStyle: {
               fontSize: 12,
               fontWeight: '600',
            },
         }}
      >
         <Tab.Screen
            name='Dashboard'
            component={DashboardScreen}
            options={{
               title: 'Home',
               tabBarLabel: 'Home',
            }}
         />
         <Tab.Screen
            name='Exercises'
            component={ExerciseLibraryScreen}
            options={{
               title: 'Exercises',
               tabBarLabel: 'Exercises',
            }}
         />
         <Tab.Screen
            name='Workouts'
            component={WorkoutsScreen}
            options={{
               title: 'Workouts',
               tabBarLabel: 'Workouts',
            }}
         />
         <Tab.Screen
            name='Progress'
            component={ProgressScreen}
            options={{
               title: 'Progress',
               tabBarLabel: 'Progress',
            }}
         />
         <Tab.Screen
            name='Profile'
            component={ProfileScreen}
            options={{
               title: 'Profile',
               tabBarLabel: 'Profile',
            }}
         />
      </Tab.Navigator>
   );
};
