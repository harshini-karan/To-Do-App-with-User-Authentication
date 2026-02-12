import React from 'react';
import {FlatList, Pressable, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {TaskForm} from '../components/TaskForm';
import {TaskItem} from '../components/TaskItem';
import {useAuth} from '../context/AuthContext';
import {useTasks} from '../context/TaskContext';

export const TodoScreen = () => {
  const {currentUserEmail, logout} = useAuth();
  const {tasks, deleteTask, toggleTask} = useTasks();

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View style={styles.headerWrap}>
            <View style={styles.topRow}>
              <View>
                <Text style={styles.greeting}>Welcome</Text>
                <Text style={styles.email}>{currentUserEmail}</Text>
              </View>
              <Pressable onPress={logout} style={styles.logoutButton}>
                <Text style={styles.logoutText}>Logout</Text>
              </Pressable>
            </View>
            <TaskForm />
            <Text style={styles.sectionTitle}>Your Tasks ({tasks.length})</Text>
          </View>
        }
        ItemSeparatorComponent={() => <View style={{height: 8}} />}
        renderItem={({item}) => (
          <TaskItem task={item} onDelete={id => void deleteTask(id)} onToggle={id => void toggleTask(id)} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No tasks yet. Add your first task above.</Text>}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#020617',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
    gap: 8,
  },
  headerWrap: {
    gap: 12,
    marginBottom: 8,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    color: '#94a3b8',
  },
  email: {
    color: '#f8fafc',
    fontWeight: '700',
  },
  logoutButton: {
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  logoutText: {
    color: '#e2e8f0',
    fontWeight: '700',
  },
  sectionTitle: {
    color: '#e2e8f0',
    fontWeight: '700',
    marginTop: 8,
  },
  empty: {
    color: '#64748b',
    textAlign: 'center',
    marginTop: 16,
  },
});
