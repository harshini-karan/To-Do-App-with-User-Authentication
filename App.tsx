import React from 'react';
import {ActivityIndicator, StatusBar, View} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {AuthProvider, useAuth} from './src/context/AuthContext';
import {TaskProvider} from './src/context/TaskContext';
import {AuthScreen} from './src/screens/AuthScreen';
import {TodoScreen} from './src/screens/TodoScreen';

const AppContent = () => {
  const {currentUserEmail, loading} = useAuth();

  if (loading) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#020617'}}>
        <ActivityIndicator color="#38bdf8" size="large" />
      </View>
    );
  }

  if (!currentUserEmail) {
    return <AuthScreen />;
  }

  return (
    <TaskProvider>
      <TodoScreen />
    </TaskProvider>
  );
};

const App = () => {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#020617" />
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </SafeAreaProvider>
  );
};

export default App;
