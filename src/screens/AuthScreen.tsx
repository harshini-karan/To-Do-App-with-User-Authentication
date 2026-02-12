import React from 'react';
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {AuthForm} from '../components/AuthForm';

export const AuthScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.header}>To-Do Auth App</Text>
        <Text style={styles.subtitle}>Register and start organizing your day 🚀</Text>
        <AuthForm />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#111827',
  },
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
    gap: 12,
  },
  header: {
    fontSize: 30,
    fontWeight: '800',
    color: '#f9fafb',
    textAlign: 'center',
  },
  subtitle: {
    color: '#9ca3af',
    textAlign: 'center',
    marginBottom: 16,
  },
});
