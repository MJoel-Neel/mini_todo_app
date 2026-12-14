import { IconFolderCode } from '@tabler/icons-react';
import TaskModal from '@/components/tasksDialog';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import useTasks, { useFilteredTasks } from '@/hooks/tasksHooks';
import { BrushCleaning } from 'lucide-react';
import type { Task } from '@/types';

export function EmptyTasks() {
  const { search, priority, page, addTask, tasks, resetView } = useTasks();
  const { isTask } = useFilteredTasks({ search, priority, page });

  if (tasks.length === 0) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <IconFolderCode />
          </EmptyMedia>
          <EmptyTitle>No tasks yet</EmptyTitle>
          <EmptyDescription>
            You haven&apos;t created any task yet. Get started by creating your first task.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="flex-row justify-center gap-2">
          <TaskModal variant="create" onConfirm={(arg) => addTask(arg as Task)}>
            <div>Create task</div>
          </TaskModal>
        </EmptyContent>
      </Empty>
    );
  }

  if (!isTask) {
    return (
      <div className="mt-10 w-full text-center text-sm text-stone-600">
        <div className="mb-5 flex justify-center text-blue-700">
          <BrushCleaning size={100} strokeWidth={0.3} />
        </div>
        <p className="mb-2">No task matches your current filters.</p>
        <button
          onClick={resetView}
          className="cursor-pointer text-blue-600 underline-offset-4 hover:underline"
        >
          Reset filters
        </button>
      </div>
    );
  }

  return null;
}
