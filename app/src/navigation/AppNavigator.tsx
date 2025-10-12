import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuthContext } from '../modules/auth/context/AuthContext';
import { LoginScreen } from '../screens/LoginScreen';
import { MainTabNavigator } from './MainTabNavigator';
import { ExerciseFormScreen } from '../screens/ExerciseFormScreen';

const Stack = createStackNavigator();

export const AppNavigator: React.FC = () => {
   const { isAuthenticated } = useAuthContext();

   return (
      <NavigationContainer>
         <Stack.Navigator screenOptions={{ headerShown: false }}>
            {isAuthenticated ? (
               <>
                  <Stack.Screen
                     name='Main'
                     component={MainTabNavigator}
                  />
                  <Stack.Screen
                     name='ExerciseForm'
                     component={ExerciseFormScreen}
                     options={{ headerShown: true, title: 'New Exercise' }}
                  />
               </>
            ) : (
               <Stack.Screen
                  name='Login'
                  component={LoginScreen}
               />
            )}
         </Stack.Navigator>
      </NavigationContainer>
   );
};
