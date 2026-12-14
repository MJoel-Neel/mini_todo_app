import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { toast } from 'sonner';
import type { Task, Priority, Settings, Theme } from '@/types';
import { TaskError } from '@/errors/tasksError';
import { validateTask } from '@/lib/validation';
import { generateId } from '@/lib/id';

export const initialTasks: Task[] = [
  {
    id: 46588868868677,
    priority: 'High',
    title: 'Fix critical login bug',
    content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    createdAt: '2026-07-28T14:30:00.000Z',
    completed: true,
  },
  {
    id: 98986532843216,
    priority: 'Low',
    title: 'Update documentation for API',
    content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    createdAt: '2026-07-29T09:15:00.000Z',
    completed: true,
  },
  {
    id: 32416745759795,
    priority: 'Low',
    title: 'Refactor user profile component',
    content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    createdAt: '2026-07-29T11:45:00.000Z',
    completed: false,
  },
  {
    id: 3879646745759795,
    priority: 'Mid',
    title: 'Implement new search filter',
    content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    createdAt: '2026-07-27T16:20:00.000Z',
    completed: false,
  },
  {
    id: 989865366543216,
    priority: 'Low',
    title: 'Review pull requests',
    content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    createdAt: '2026-07-26T08:00:00.000Z',
    completed: false,
  },
  {
    id: 32996745759795,
    priority: 'Low',
    title: 'Optimize image loading',
    content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    createdAt: '2026-07-22T12:00:00.000Z',
    completed: true,
  },
  {
    id: 32446745959795,
    priority: 'Mid',
    title: 'Update footer links',
    content: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    createdAt: '2026-07-25T10:30:00.000Z',
    completed: true,
  },
];

const defaultSettings: Settings = {
  size: 'sm',
  font: 'mono',
};

interface TaskStore {
  tasks: Task[];
  search: string;
  priority: Priority | '';
  numberPerPage: number;
  page: number;
  settings: Settings;
  theme: Theme;
  error: string | null;
  isLoading: boolean;

  setLoading: (loading: boolean) => void;
  setError: (error: string) => void;
  clearError: () => void;
  setTheme: (theme: Theme) => void;
  toggleTask: (taskId: number, checked?: boolean) => void;
  setTaskCompleted: (taskId: number, value: boolean) => void;
  updateSettings: (newSettings: Partial<Settings>) => void;
  resetSettings: () => void;
  addTask: (task: Task) => void;
  deleteTask: (taskId: number) => void;
  resetView: () => void;
  setSearch: (search: string) => void;
  setPriority: (priority: Priority | '') => void;
  setNumberPerPage: (value: number) => void;
  setPage: (value: number) => void;
  updateTask: (id: number, taskToUpdate: Partial<Task>) => void;
}

const STORAGE_NAME = 'mini-todo-app-task-storage';
const STORAGE_VERSION = 2;

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: initialTasks,
      search: '',
      priority: '',
      numberPerPage: 5,
      page: 1,
      settings: defaultSettings,
      theme: 'light',
      error: null,
      isLoading: false,

      setLoading: (loading) => set({ isLoading: loading }),
      setError: (err) => set({ error: err }),
      clearError: () => set({ error: null }),
      setTheme: (theme) => set({ theme }),

      setPage: (value) => set({ page: value }),
      setSearch: (search) => set({ search, page: 1 }),
      setPriority: (priority) => set({ priority, page: 1 }),
      setNumberPerPage: (value) => set({ numberPerPage: value, page: 1 }),

      // Fix QA-09 : `checked === false` doit SET à false, pas toggler.
      toggleTask: (taskId, checked) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === taskId
              ? { ...task, completed: checked === undefined ? !task.completed : checked }
              : task
          ),
        })),

      setTaskCompleted: (taskId, value) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === taskId ? { ...task, completed: value } : task
          ),
        })),

      // Fusion de `addTask` et `createTask` (QA-08) — un seul point d'entrée.
      addTask: (newTask) => {
        try {
          validateTask(newTask);
          set((state) => {
            const existingIds = new Set(state.tasks.map((t) => t.id));
            const id = existingIds.has(newTask.id) ? generateId(existingIds) : newTask.id;
            return {
              tasks: [{ ...newTask, id, title: newTask.title.trim() }, ...state.tasks],
              page: 1,
              error: null,
            };
          });
        } catch (e) {
          if (e instanceof TaskError) set({ error: e.message });
        }
      },

      deleteTask: (taskId) => {
        set((state) => ({ tasks: state.tasks.filter((task) => task.id !== taskId) }));
        toast.info('Task deleted successfully', { position: 'top-center' });
      },

      // FE-19 + ARCH-03 : reset honnête (page, filtres) sans délai artificiel.
      resetView: () => set({ page: 1, search: '', priority: '' }),

      updateTask: (id, taskToUpdate) => {
        try {
          const existing = get().tasks.find((t) => t.id === id);
          if (!existing) throw new TaskError('Task not found');
          const merged = { ...existing, ...taskToUpdate };
          validateTask(merged);
          set((state) => ({
            tasks: state.tasks.map((task) => (task.id === id ? merged : task)),
            error: null,
          }));
          toast.success('Task updated successfully', { position: 'top-center' });
        } catch (e) {
          if (e instanceof Error) set({ error: e.message });
        }
      },

      updateSettings: (newSettings) => {
        set((state) => ({ settings: { ...state.settings, ...newSettings } }));
        toast.info('Preferences saved', { position: 'top-center' });
      },

      resetSettings: () => set({ settings: defaultSettings, numberPerPage: 5, page: 1 }),
    }),
    {
      name: STORAGE_NAME,
      version: STORAGE_VERSION,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        tasks: state.tasks,
        theme: state.theme,
        settings: state.settings,
        numberPerPage: state.numberPerPage,
        page: state.page,
      }),
      migrate: (persistedState: unknown, version: number) => {
        const state = (persistedState ?? {}) as Partial<{
          tasks: Array<Task & { create_at?: string }>;
          theme: Theme;
          settings: Settings;
          numberPerPage: number;
          page: number;
        }>;
        if (version < 1) {
          state.settings ??= defaultSettings;
          state.numberPerPage ??= 5;
          state.page ??= 1;
        }
        if (version < 2 && Array.isArray(state.tasks)) {
          state.tasks = state.tasks.map((t) => {
            const { create_at, ...rest } = t;
            return {
              ...rest,
              createdAt: (t as Task).createdAt ?? create_at ?? new Date().toISOString(),
            } as Task;
          });
        }
        return state as unknown as TaskStore;
      },
      onRehydrateStorage: () => (state, error) => {
        if (error && state) {
          state.setError('Failed to load stored data. Starting with defaults.');
        }
      },
    }
  )
);
