import TaskItem from './taskItem';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Trash, RotateCcw, Plus } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import useTasks, { useFilteredTasks } from '@/hooks/tasksHooks';
import TaskModal from '@/components/tasksDialog';
import type { Task } from '@/types';
import { EmptyTasks } from './emptyTasks';
import { AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

export function TaskList() {
  const { search, priority, page, resetView, addTask } = useTasks();
  const filter = useFilteredTasks({ search, priority, page });
  const {
    currentPageData: tasks,
    toggleAll,
    deleteAll,
    isAllSelected,
    isSelectedExist,
    isTask,
  } = filter;

  const handleRefresh = () => {
    resetView();
    toast.info('View reset', { position: 'top-center' });
  };

  return (
    <div className="m-auto w-15/16">
      <div className="flex items-center justify-between">
        <div className="ml-10 flex h-fit w-3/10 content-center items-center justify-start gap-3">
          <Tooltip>
            <TooltipTrigger asChild>
              <Checkbox
                checked={isAllSelected}
                onCheckedChange={(v) => toggleAll(v === true)}
                aria-label="Mark all tasks on this page as done"
                className="border-chart-2 cursor-pointer px-2 py-2"
              />
            </TooltipTrigger>
            <TooltipContent>
              <p>Mark all as done</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <div>
                {isSelectedExist ? (
                  <TaskModal variant="deleteAll" onConfirm={deleteAll}>
                    <Trash className="border-chart-2" />
                  </TaskModal>
                ) : (
                  <Button
                    disabled
                    className="bg-border cursor-not-allowed p-2"
                    aria-label="No completed tasks to delete"
                  >
                    <Trash strokeWidth={1} size={22} />
                  </Button>
                )}
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <p>Delete completed tasks on this page</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={handleRefresh}
                className="bg-border cursor-pointer rounded p-2"
                aria-label="Reset view"
              >
                <RotateCcw size={22} strokeWidth={0.8} />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Reset view</p>
            </TooltipContent>
          </Tooltip>
        </div>

        <Tooltip>
          <TooltipTrigger asChild>
            <div className="flex cursor-pointer justify-end pr-5">
              <TaskModal variant="create" onConfirm={(arg) => addTask(arg as Task)}>
                <Plus
                  strokeWidth={1}
                  className="min-h-10 min-w-10 cursor-pointer text-blue-600"
                  aria-label="Add new task"
                />
              </TaskModal>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>Add new task</p>
          </TooltipContent>
        </Tooltip>
      </div>

      {isTask && (
        <div className="mt-5 grid grid-cols-1 gap-5 p-2">
          <AnimatePresence mode="wait">
            {tasks.map((task) => (
              <TaskItem key={task.id} item={task} />
            ))}
          </AnimatePresence>
        </div>
      )}
      <EmptyTasks />
    </div>
  );
}
