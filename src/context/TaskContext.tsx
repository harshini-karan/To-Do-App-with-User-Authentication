import React, {createContext, useContext, useEffect, useMemo, useState} from 'react';
import {Task} from '../types/models';
import {readJson, STORAGE_KEYS, writeJson} from '../utils/storage';
import {useAuth} from './AuthContext';

interface TaskMap {
  [email: string]: Task[];
}

interface TaskInput {
  title: string;
  description: string;
  dueAt: string;
  priority: Task['priority'];
  category?: string;
}

interface TaskContextValue {
  tasks: Task[];
  addTask: (input: TaskInput) => Promise<void>;
  toggleTask: (id: string) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
}

const TaskContext = createContext<TaskContextValue | undefined>(undefined);

const priorityScore: Record<Task['priority'], number> = {
  high: 3,
  medium: 2,
  low: 1,
};

const rankTasks = (task: Task): number => {
  const dueMs = new Date(task.dueAt).getTime();
  const createdMs = new Date(task.createdAt).getTime();
  // Mixed ranking algorithm for bonus points:
  // Higher priority and earlier deadlines bubble to top.
  return priorityScore[task.priority] * 1_000_000 - dueMs / 1000 - createdMs / 10_000;
};

const sortTasks = (tasks: Task[]): Task[] => {
  return [...tasks].sort((a, b) => {
    if (a.completed !== b.completed) {
      return Number(a.completed) - Number(b.completed);
    }

    return rankTasks(b) - rankTasks(a);
  });
};

export const TaskProvider = ({children}: {children: React.ReactNode}) => {
  const {currentUserEmail} = useAuth();
  const [taskMap, setTaskMap] = useState<TaskMap>({});

  useEffect(() => {
    const loadTasks = async () => {
      const savedTasks = await readJson<TaskMap>(STORAGE_KEYS.tasksByUser, {});
      setTaskMap(savedTasks);
    };

    void loadTasks();
  }, []);

  const persist = async (next: TaskMap) => {
    setTaskMap(next);
    await writeJson(STORAGE_KEYS.tasksByUser, next);
  };

  const addTask = async (input: TaskInput) => {
    if (!currentUserEmail) {
      return;
    }

    const current = taskMap[currentUserEmail] ?? [];
    const nextTask: Task = {
      id: `${Date.now()}`,
      title: input.title,
      description: input.description,
      createdAt: new Date().toISOString(),
      dueAt: input.dueAt,
      priority: input.priority,
      completed: false,
      category: input.category?.trim() || undefined,
    };

    await persist({...taskMap, [currentUserEmail]: [nextTask, ...current]});
  };

  const toggleTask = async (id: string) => {
    if (!currentUserEmail) {
      return;
    }

    const current = taskMap[currentUserEmail] ?? [];
    const next = current.map(task =>
      task.id === id ? {...task, completed: !task.completed} : task,
    );

    await persist({...taskMap, [currentUserEmail]: next});
  };

  const deleteTask = async (id: string) => {
    if (!currentUserEmail) {
      return;
    }

    const current = taskMap[currentUserEmail] ?? [];
    const next = current.filter(task => task.id !== id);
    await persist({...taskMap, [currentUserEmail]: next});
  };

  const tasks = useMemo(() => {
    if (!currentUserEmail) {
      return [];
    }

    return sortTasks(taskMap[currentUserEmail] ?? []);
  }, [currentUserEmail, taskMap]);

  const value = useMemo(() => ({tasks, addTask, toggleTask, deleteTask}), [tasks]);

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used inside TaskProvider.');
  }

  return context;
};
