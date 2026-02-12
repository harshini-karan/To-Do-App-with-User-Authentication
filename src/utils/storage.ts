import AsyncStorage from '@react-native-async-storage/async-storage';

export const STORAGE_KEYS = {
  users: 'todo_users',
  currentUser: 'todo_current_user',
  tasksByUser: 'todo_tasks_by_user',
} as const;

export const readJson = async <T>(key: string, fallback: T): Promise<T> => {
  const value = await AsyncStorage.getItem(key);
  if (!value) {
    return fallback;
  }

  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
};

export const writeJson = async (key: string, value: unknown): Promise<void> => {
  await AsyncStorage.setItem(key, JSON.stringify(value));
};
