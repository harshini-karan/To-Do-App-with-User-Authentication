import React, {useState} from 'react';
import {Alert, Pressable, StyleSheet, Text, TextInput, View} from 'react-native';
import {useAuth} from '../context/AuthContext';

export const AuthForm = () => {
  const {login, register} = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);

  const submit = async () => {
    if (!email.includes('@') || password.length < 6) {
      Alert.alert('Validation', 'Enter a valid email and min 6-char password.');
      return;
    }

    const action = isLogin ? login : register;
    const result = await action(email, password);

    if (!result.ok) {
      Alert.alert('Authentication Error', result.message ?? 'Please try again.');
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{isLogin ? 'Login' : 'Create Account'}</Text>
      <TextInput
        placeholder="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      <Pressable style={styles.primaryButton} onPress={submit}>
        <Text style={styles.primaryButtonText}>{isLogin ? 'Login' : 'Register'}</Text>
      </Pressable>

      <Pressable onPress={() => setIsLogin(prev => !prev)}>
        <Text style={styles.linkText}>
          {isLogin ? "Don't have an account? Register" : 'Already have an account? Login'}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1f2937',
    borderRadius: 16,
    padding: 16,
    gap: 12,
  },
  title: {
    color: '#f9fafb',
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#374151',
    borderRadius: 10,
    color: '#f9fafb',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  primaryButton: {
    backgroundColor: '#8b5cf6',
    borderRadius: 10,
    paddingVertical: 12,
  },
  primaryButtonText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: '700',
  },
  linkText: {
    color: '#c4b5fd',
    textAlign: 'center',
  },
});
