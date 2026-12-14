import { useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useTaskStore } from '@/store/tasksStore';
import type { Priority, Task } from '@/types';

interface FilterParams {
  search?: string;
  priority?: Priority | '';
  page: number;
}

// Fonctions pures (ARCH-02)
function filterTasks(tasks: Task[], search?: string, priority?: Priority | ''): Task[] {
  let filtered = tasks;
  if (search) {
    const query = search.toLowerCase().trim();
    if (query) {
      filtered = filtered.filter((task) => task.title.toLowerCase().includes(query));
    }
  }
  if (priority) {
    filtered = filtered.filter((task) => task.priority === priority);
  }
  return filtered;
}

export const useFilteredTasks = (params: FilterParams) => {
  const { tasks, numberPerPage, setTaskCompleted, deleteTask } = useTaskStore(
    useShallow((s) => ({
      tasks: s.tasks,
      numberPerPage: s.numberPerPage,
      setTaskCompleted: s.setTaskCompleted,
      deleteTask: s.deleteTask,
    }))
  );

  return useMemo(() => {
    const filtered = filterTasks(tasks, params.search, params.priority);
    const totalTasks = filtered.length;
    const maxNumberPage = Math.max(1, Math.ceil(totalTasks / numberPerPage));
    const firstTask = (params.page - 1) * numberPerPage;
    const lastTask = Math.min(totalTasks, firstTask + numberPerPage);
    const currentPageData = filtered.slice(firstTask, lastTask);

    const deleteCompletedInPage = () => {
      currentPageData.forEach((task) => {
        if (task.completed) deleteTask(task.id);
      });
    };

    const setAllInPage = (checked: boolean) => {
      currentPageData.forEach((task) => setTaskCompleted(task.id, checked));
    };

    const isTask = currentPageData.length > 0 && tasks.length > 0;
    const isSelectedExist = currentPageData.some((t) => t.completed);
    const isAllSelected = isTask && currentPageData.every((t) => t.completed);

    return {
      toggleAll: setAllInPage,
      deleteAll: deleteCompletedInPage,
      isAllSelected,
      isSelectedExist,
      isTask,
      filtered,
      maxNumberPage,
      currentPageData,
    };
  }, [
    tasks,
    params.search,
    params.priority,
    params.page,
    numberPerPage,
    setTaskCompleted,
    deleteTask,
  ]);
};

const useTasks = () => {
  return useTaskStore(
    useShallow((state) => ({
      tasks: state.tasks,
      search: state.search,
      page: state.page,
      priority: state.priority,
      numberPerPage: state.numberPerPage,
      setPage: state.setPage,
      toggleTask: state.toggleTask,
      setTaskCompleted: state.setTaskCompleted,
      addTask: state.addTask,
      deleteTask: state.deleteTask,
      resetView: state.resetView,
      setSearch: state.setSearch,
      setPriority: state.setPriority,
      setNumberPerPage: state.setNumberPerPage,
      updateTask: state.updateTask,
    }))
  );
};

export const useStyling = () => {
  return useTaskStore(
    useShallow((state) => ({
      settings: state.settings,
      resetSettings: state.resetSettings,
      theme: state.theme,
      setTheme: state.setTheme,
      setNumberPerPage: state.setNumberPerPage,
      updateSettings: state.updateSettings,
      numberPerPage: state.numberPerPage,
      police: state.settings.size,
      font: state.settings.font,
    }))
  );
};

export const useTasksError = () => {
  return useTaskStore(
    useShallow((state) => ({
      error: state.error,
      clearError: state.clearError,
    }))
  );
};

export const useLoading = () => {
  return useTaskStore(
    useShallow((state) => ({
      isLoading: state.isLoading,
      setLoading: state.setLoading,
    }))
  );
};

export default useTasks;
