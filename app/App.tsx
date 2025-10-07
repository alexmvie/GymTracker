import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';

import { AuthProvider, useAuthContext } from './src/modules/auth/context/AuthContext';

function AppContent() {
      const { user, isLoading, isAuthenticated, isInitialized } = useAuthContext();

      // Show loading spinner while auth is initializing
      if (!isInitialized || isLoading) {
            return (
                  <View style={styles.container}>
                        <ActivityIndicator size="large" color="#4CAF50" />
                        <Text style={styles.loadingText}>Initializing...</Text>
                  </View>
            );
      }

      return (
            <View style={styles.container}>
                  <Text style={styles.title}>🏋️ GymTracker</Text>
                  <Text style={styles.subtitle}>
                        {isAuthenticated ? `✅ Signed in as ${user?.email}` : '🔒 Not signed in'}
                  </Text>
                  <Text style={styles.info}>
                        Auth Status: {isAuthenticated ? 'Authenticated' : 'Guest'}
                  </Text>
                  {user && (
                        <Text style={styles.info}>
                              User ID: {user.id.substring(0, 8)}...
                        </Text>
                  )}
                  <Text style={styles.timestamp}>Build: {new Date().toLocaleTimeString()}</Text>
                  <StatusBar style='auto' />
            </View>
      );
}

export default function App() {
      return (
            <AuthProvider>
                  <AppContent />
            </AuthProvider>
      );
}

const styles = StyleSheet.create({
      container: {
            flex: 1,
            backgroundColor: '#fff',
            alignItems: 'center',
            justifyContent: 'center',
      },
      title: {
            fontSize: 32,
            fontWeight: 'bold',
            marginBottom: 16,
      },
      subtitle: {
            fontSize: 18,
            color: '#4CAF50',
            marginBottom: 8,
      },
      info: {
            fontSize: 14,
            color: '#333',
            marginBottom: 4,
      },
      loadingText: {
            fontSize: 16,
            color: '#666',
            marginTop: 16,
      },
      timestamp: {
            fontSize: 14,
            color: '#666',
            marginTop: 16,
      },
});
