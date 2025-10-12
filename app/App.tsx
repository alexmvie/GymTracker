import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { AuthProvider, useAuthContext } from './src/modules/auth/context/AuthContext';
import { AppNavigator } from './src/navigation/AppNavigator';
import { SafeAreaProvider } from 'react-native-safe-area-context';

function AppContent() {
      const { isInitialized } = useAuthContext();

      if (!isInitialized) {
            return (
                  <View style={styles.container}>
                        <ActivityIndicator size="large" color="#4CAF50" />
                  </View>
            );
      }

      return (
            <>
                  <StatusBar style="auto" />
                  <AppNavigator />
            </>
      );
}

export default function App() {
      return (
            <SafeAreaProvider>
                  <AuthProvider>
                        <AppContent />
                  </AuthProvider>
            </SafeAreaProvider>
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
