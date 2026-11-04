import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Task, Priority, Settings, Theme } from '@/types.ts';
import { toast } from "sonner"
import { TaskError } from '@/errors/tasksError.ts'


export const initialTasks: Task[] = [
    {
        id: 46588868868677,
        priority: "High",
        title: "Fix critical login bug",
        content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus totam aperiam similique autem amet consequuntur voluptate consequatur soluta excepturi omnis quasi perspiciatis quaerat rerum asperiores, sunt nam ab expedita velit.",
        create_at: "2026-07-28 14:30", // Kept as string, corrected date format
        completed: true
    },
    {
        id: 98986532843216,
        priority: "Low",
        title: "Update documentation for API",
        content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus totam aperiam similique autem amet consequuntur voluptate consequatur soluta excepturi omnis quasi perspiciatis quaerat rerum asperiores, sunt nam ab expedita velit.",
        create_at: "2026-07-29 09:15",
        completed: true
    },
    {
        id: 32416745759795,
        priority: "Low",
        title: "Refactor user profile component",
        content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus totam aperiam similique autem amet consequuntur voluptate consequatur soluta excepturi omnis quasi perspiciatis quaerat rerum asperiores, sunt nam ab expedita velit.",
        create_at: "2026-07-29 11:45",
        completed: false
    },
    {
        id: 3879646745759795,
        priority: "Mid",
        title: "Implement new search filter",
        content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus totam aperiam similique autem amet consequuntur voluptate consequatur soluta excepturi omnis quasi perspiciatis quaerat rerum asperiores, sunt nam ab expedita velit.",
        create_at: "2026-07-27 16:20",
        completed: false
    },
    {
        id: 989865366543216,
        priority: "Low",
        title: "Review pull requests",
        content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus totam aperiam similique autem amet consequuntur voluptate consequatur soluta excepturi omnis quasi perspiciatis quaerat rerum asperiores, sunt nam ab expedita velit.",
        create_at: "2026-07-26 08:00",
        completed: false
    },
    {
        id: 32996745759795,
        priority: "Low",
        title: "Optimize image loading",
        content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus totam aperiam similique autem amet consequuntur voluptate consequatur soluta excepturi omnis quasi perspiciatis quaerat rerum asperiores, sunt nam ab expedita velit.",
        create_at: "2026-07-22 12:00",
        completed: true
    },
    {
        id: 32446745959795,
        priority: "Mid",
        title: "Update footer links",
        content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus totam aperiam similique autem amet consequuntur voluptate consequatur soluta excepturi omnis quasi perspiciatis quaerat rerum asperiores, sunt nam ab expedita velit.",
        create_at: "2026-07-25 10:30",
        completed: true
    }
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

    // Actions
    setLoading: (loading : boolean) => void;
    setError: (error : string) => void;
    clearError: () => void;
    setTheme: (theme: Theme) => void;
    toggleTask: (taskId: number, checked?: boolean) => void;
    updateSettings: (newSettings: Partial<Settings>) => void;
    resetSettings: () => void;
    addTask: (task: Task) => void;
    deleteTask: (taskId: number) => void;
    setTask: () => void;
    setSearch: (search: string) => void;
    setPriority: (priority: Priority | '') => void;
    setNumberPerPage: (value: number) => void;
    setPage: (value: number) => void;
    updateTask: (id: number, taskToUpdate: Task) => void;
    createTask: (task: Task) => void
}

export const MINI_TODO_APP_THEME = 'mini-todo-app-theme'

export const useTaskStore = create<TaskStore>()(
    persist((set) => ({
        tasks: initialTasks,
        search: '',
        theme: 'light',

        priority: '',
        numberPerPage: 5,
        page: 1,
        error: null,
        isLoading: false,
        setLoading: (loading) => set({isLoading : loading}),
        setError: (err) => set({error : err}),
        clearError: () => set({error : null}),
        setTheme: (theme) => set({ theme }),
        setNumberPerPage: (value) => set({ numberPerPage: value }),
        setPage: (value) => set({ page: value }),

        toggleTask: (taskId, checked) =>
            set((state) => {
                if (checked) {
                    return {
                        tasks: state.tasks.map((task) =>
                            task.id === taskId ? { ...task, completed: checked } : task
                        ),
                    }
                }

                return {
                    tasks: state.tasks.map((task) =>
                        task.id === taskId ? { ...task, completed: !task.completed } : task
                    ),
                }
            }),

        addTask: (newTask) => {try {
            if (newTask.title.length < 3) throw new TaskError('Title must have 3 chars min length');
            set(state => ({tasks: [...state.tasks, newTask]}));
        }
         catch(e) {
                if(e instanceof Error) set({error: e.message})
            }},

        deleteTask: (taskId) => set((state) => {
            setTimeout(() => toast.info("Task deleted successfully", { position: 'top-center' })
                , 500)
            return { tasks: state.tasks.filter((task) => task.id !== taskId) }
        }),

        setTask: () => set(state => ({ tasks: state.tasks /*initialTasks*/, page: 1 })
        ),

        setSearch: (search) => set({ search }),
        setPriority: (priority) => set({ priority }),
        updateTask: (id, taskToUpdate) => {try {
            set(state => {
            if (taskToUpdate.title.length < 3) {
                throw new TaskError('Title must have 3 chars min length')
            }

            const newTasks = state.tasks.map(task => {
                return (task.id === id) ? { ...task, ...taskToUpdate } : task
            })
            setTimeout(() => toast.success("Task Updated successfully", { position: 'top-center' })
                , 500)
            return { tasks: newTasks || state.tasks }
        })
        } catch(e) {
            if(e instanceof Error) set({error: e.message})
        }   
    },

        createTask: (newTask) => {try{set(state => {
            if (!newTask.id || newTask.title.length < 3) {
                throw new TaskError('Title must have 3 chars min length')
                return { tasks: state.tasks }
            }
            setTimeout(() => toast.success("Task Created successfully", { position: 'top-center' })
                , 500)
            return { tasks: [newTask, ...state.tasks] }
        })} catch(e) {
            if(e instanceof Error) set({error: e.message})
        }
    },

        settings: defaultSettings,
        updateSettings: (newSettings) =>
            set((state) => {
                setTimeout(() => toast.info("Preferences settled successfully", { position: 'top-center' })
                    , 500)
                return { settings: { ...state.settings, ...newSettings } }
            }),
        resetSettings: () => set({ settings: defaultSettings, numberPerPage: 5 }),
    }), {
        name: 'mini-todo-app-task-storage',
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({ tasks: state.tasks, theme: state.theme })
    }
    )
);
