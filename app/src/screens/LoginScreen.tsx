import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { useAuthContext } from '../modules/auth/context/AuthContext';

export const LoginScreen: React.FC = () => {
   const [email, setEmail] = useState('');
   const [password, setPassword] = useState('');
   const [isSignUp, setIsSignUp] = useState(false);
   const { signIn, signUp, isLoading } = useAuthContext();

   const handleEmailAuth = async () => {
      if (!email || !password) {
         Alert.alert('Error', 'Please fill in all fields');
         return;
      }

      try {
         if (isSignUp) {
            await signUp(email, password, email.split('@')[0]);
         } else {
            await signIn(email, password);
         }
      } catch (error: any) {
         Alert.alert('Error', error.message);
      }
   };

   return (
      <View style={styles.container}>
         <Text style={styles.logo}>🏋️</Text>
         <Text style={styles.title}>GymTracker</Text>

         <TextInput
            style={styles.input}
            placeholder='Email'
            value={email}
            onChangeText={setEmail}
            autoCapitalize='none'
            keyboardType='email-address'
         />

         <TextInput
            style={styles.input}
            placeholder='Password'
            value={password}
            onChangeText={setPassword}
            secureTextEntry
         />

         <TouchableOpacity
            style={styles.button}
            onPress={handleEmailAuth}
            disabled={isLoading}
         >
            {isLoading ? (
               <ActivityIndicator color='#fff' />
            ) : (
               <Text style={styles.buttonText}>{isSignUp ? 'Sign Up' : 'Sign In'}</Text>
            )}
         </TouchableOpacity>

         <TouchableOpacity onPress={() => setIsSignUp(!isSignUp)}>
            <Text style={styles.switchText}>
               {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
            </Text>
         </TouchableOpacity>
      </View>
   );
};

const styles = StyleSheet.create({
   container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
      backgroundColor: '#fff',
   },
   logo: {
      fontSize: 60,
      marginBottom: 10,
   },
   title: {
      fontSize: 32,
      fontWeight: 'bold',
      marginBottom: 40,
      color: '#333',
   },
   input: {
      width: '100%',
      height: 50,
      borderWidth: 1,
      borderColor: '#ddd',
      borderRadius: 8,
      paddingHorizontal: 15,
      marginBottom: 15,
      fontSize: 16,
   },
   button: {
      width: '100%',
      height: 50,
      backgroundColor: '#4CAF50',
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 15,
   },
   buttonText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '600',
   },
   switchText: {
      color: '#4CAF50',
      marginTop: 20,
   },
});
