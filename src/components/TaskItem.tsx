import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {Task} from '../types/models';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TaskItem = ({task, onToggle, onDelete}: TaskItemProps) => {
  return (
    <View style={[styles.card, task.completed && styles.cardDone]}>
      <View style={styles.headRow}>
        <Text style={[styles.title, task.completed && styles.done]}>{task.title}</Text>
        <Text style={styles.priority}>{task.priority.toUpperCase()}</Text>
      </View>
      <Text style={[styles.description, task.completed && styles.done]}>{task.description}</Text>
      <Text style={styles.meta}>Category: {task.category ?? 'General'}</Text>
      <Text style={styles.meta}>Created: {new Date(task.createdAt).toLocaleString()}</Text>
      <Text style={styles.meta}>Deadline: {task.dueAt}</Text>

      <View style={styles.actions}>
        <Pressable onPress={() => onToggle(task.id)} style={styles.actionButton}>
          <Text style={styles.actionText}>{task.completed ? 'Undo' : 'Complete'}</Text>
        </Pressable>
        <Pressable onPress={() => onDelete(task.id)} style={[styles.actionButton, styles.delete]}>
          <Text style={styles.actionText}>Delete</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: '#1e293b',
    borderRadius: 14,
    backgroundColor: '#0f172a',
    padding: 12,
    gap: 4,
  },
  cardDone: {
    opacity: 0.75,
  },
  headRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  priority: {
    color: '#fbbf24',
    fontSize: 12,
    fontWeight: '700',
  },
  description: {
    color: '#cbd5e1',
  },
  meta: {
    color: '#64748b',
    fontSize: 12,
  },
  done: {
    textDecorationLine: 'line-through',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  actionButton: {
    backgroundColor: '#334155',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  delete: {
    backgroundColor: '#7f1d1d',
  },
  actionText: {
    color: '#fff',
    fontWeight: '700',
  },
});
