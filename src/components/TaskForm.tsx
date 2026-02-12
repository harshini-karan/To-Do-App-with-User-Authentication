import React, {useState} from 'react';
import {Pressable, StyleSheet, Text, TextInput, View} from 'react-native';
import {useTasks} from '../context/TaskContext';
import {Priority} from '../types/models';

const priorities: Priority[] = ['high', 'medium', 'low'];

export const TaskForm = () => {
  const {addTask} = useTasks();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueAt, setDueAt] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState('General');

  const saveTask = async () => {
    if (!title.trim() || !description.trim() || !dueAt.trim()) {
      return;
    }

    await addTask({
      title: title.trim(),
      description: description.trim(),
      dueAt,
      priority,
      category,
    });

    setTitle('');
    setDescription('');
    setDueAt('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Add Task</Text>
      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
        placeholderTextColor="#6b7280"
      />
      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        style={styles.input}
        placeholderTextColor="#6b7280"
      />
      <TextInput
        placeholder="Deadline (YYYY-MM-DD HH:mm)"
        value={dueAt}
        onChangeText={setDueAt}
        style={styles.input}
        placeholderTextColor="#6b7280"
      />
      <TextInput
        placeholder="Category / Tag"
        value={category}
        onChangeText={setCategory}
        style={styles.input}
        placeholderTextColor="#6b7280"
      />

      <View style={styles.priorityRow}>
        {priorities.map(level => (
          <Pressable
            key={level}
            style={[styles.chip, priority === level && styles.activeChip]}
            onPress={() => setPriority(level)}>
            <Text style={[styles.chipText, priority === level && styles.activeChipText]}>{level}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable onPress={saveTask} style={styles.button}>
        <Text style={styles.buttonText}>Create Task</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0f172a',
    borderWidth: 1,
    borderColor: '#1e293b',
    borderRadius: 14,
    padding: 12,
    gap: 8,
  },
  heading: {
    color: '#e2e8f0',
    fontWeight: '700',
    fontSize: 16,
  },
  input: {
    backgroundColor: '#020617',
    borderColor: '#1e293b',
    borderWidth: 1,
    borderRadius: 10,
    color: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  priorityRow: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  activeChip: {
    backgroundColor: '#22c55e',
    borderColor: '#22c55e',
  },
  chipText: {
    color: '#94a3b8',
    textTransform: 'capitalize',
  },
  activeChipText: {
    color: '#022c22',
    fontWeight: '700',
  },
  button: {
    backgroundColor: '#3b82f6',
    borderRadius: 10,
    paddingVertical: 10,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '700',
  },
});
