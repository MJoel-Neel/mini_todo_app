import { useTaskStore } from '@/store/tasksStore.ts';
import { useMemo } from 'react';
interface FilterParams {
  search?: string;
  priority?: string;
  page: number
}



export const useFilteredTasks = (params: FilterParams) => {
  const tasks = useTaskStore((state) => state.tasks);
  const numberPerPage = useTaskStore((state) => state.numberPerPage);
  const { toggleTask } = useTasks()
  const { deleteTask } = useTasks()


  return useMemo(() => {
    let filtered = tasks;

    if (params.search) {
      const query = params.search.toLowerCase().trim();
      filtered = filtered.filter((task) =>
        task.title.toLowerCase().includes(query)
      );
    }

    if (params.priority) {
      filtered = filtered.filter((task) => task.priority === params.priority);
    }

    const totalTasks: number = filtered.length
    const maxNumberPage: number = Math.ceil(totalTasks / numberPerPage)
    const firstTask = (params.page - 1) * numberPerPage
    const lastTask = Math.min(totalTasks, firstTask + numberPerPage)
    let currentPageData = filtered.slice(firstTask, lastTask)

    const deleteAll = () => {
      currentPageData.map(task => (task.completed && deleteTask(task.id)))
    }

    const toggleAll = (checked: boolean) => {
      currentPageData.map(task => toggleTask(task.id, checked))
    }

    const isTask = currentPageData.length > 0 && tasks.length > 0
    const isSelectedExist = currentPageData.filter(tasks => tasks.completed === true).length > 0
    const isAllSelected = isTask === false ? false : currentPageData.filter(tasks => tasks.completed === false).length === 0


    return {
      toggleAll, deleteAll, isAllSelected, isSelectedExist, isTask,
      filtered, maxNumberPage, currentPageData
    };
  }, [tasks, params.search, params.priority, params.page, numberPerPage]);
};

const useTasks = () => {
  return {
    tasks: useTaskStore(state => state.tasks),
    search: useTaskStore(state => state.search),
    page: useTaskStore(state => state.page),
    setPage: useTaskStore(state => state.setPage),
    priority: useTaskStore(state => state.priority),
    numberPerPage: useTaskStore(state => state.numberPerPage),
    toggleTask: useTaskStore(state => state.toggleTask),
    addTask: useTaskStore(state => state.addTask),
    deleteTask: useTaskStore(state => state.deleteTask),
    setTask: useTaskStore(state => state.setTask),
    setSearch: useTaskStore(state => state.setSearch),
    setPriority: useTaskStore(state => state.setPriority),
    setNumberPerPage: useTaskStore(state => state.setNumberPerPage),
    updateTask: useTaskStore(state => state.updateTask),
    createTask: useTaskStore(state => state.createTask)
  }
}

export const useStyling = () => {
  return {
    settings: useTaskStore(state => state.settings),
    resetSettings: useTaskStore(state => state.resetSettings),
    theme: useTaskStore(state => state.theme),
    setNumberPerPage: useTaskStore(state => state.setNumberPerPage),
    setTheme: useTaskStore(state => state.setTheme),
    updateSettings: useTaskStore(state => state.updateSettings),
    numberPerPage: useTaskStore(state => state.numberPerPage),
    police: useTaskStore(state => state.settings.size),
    font: useTaskStore(state => state.settings.font),
  }
}

export const useTasksError = () => {
  return {
    error: useTaskStore(state => state.error),
    clearError: useTaskStore(state => state.clearError),
  }
}

export const useLoading = () => {
  return {
    isLoading: useTaskStore(state => state.isLoading),
    setLoading: useTaskStore(state => state.setLoading),
  }
}

export default (useTasks)


