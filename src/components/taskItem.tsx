import type { Task } from '@/types';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Badge } from '@/components/ui/badge';
import { Trash, Pencil } from 'lucide-react';
import { useTaskStore } from '@/store/tasksStore';
import TaskModal from '@/components/tasksDialog';
import { useStyling } from '@/hooks/tasksHooks';
import { sizeClass } from '@/lib/typography';
import { motion, useReducedMotion } from 'motion/react';

interface TaskItemProps {
  item: Task;
}

const COLOR_MAP: Record<Task['priority'], string> = {
  High: 'bg-red-400/30 text-red-800 border-red-800 dark:text-red-300 dark:border-red-300',
  Mid: 'bg-blue-400/30 text-blue-800 border-blue-800 dark:text-blue-300 dark:border-blue-300',
  Low: 'bg-green-400/30 text-green-800 border-green-800 dark:text-green-300 dark:border-green-300',
};

export default function TaskItem({ item }: TaskItemProps) {
  const { deleteTask, toggleTask, updateTask } = useTaskStore();
  const { police } = useStyling();
  const reduce = useReducedMotion();
  const textCls = sizeClass(police);
  const idStr = item.id.toString();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: -4 }}
      animate={reduce ? {} : { opacity: 1, y: 0 }}
      exit={reduce ? {} : { opacity: 0 }}
      transition={reduce ? { duration: 0 } : { duration: 0.15, ease: 'easeOut' }}
      className="bg-secondary text-card-foreground dark:bg-card grid grid-cols-[6fr_3fr_3fr] items-center rounded px-2 py-1 xl:py-2"
    >
      <FieldGroup>
        <Field orientation="horizontal">
          <Checkbox
            checked={item.completed}
            onCheckedChange={() => toggleTask(item.id)}
            className="border-chart-1 cursor-pointer rounded p-2"
            id={idStr}
            aria-label={`Mark "${item.title}" as ${item.completed ? 'incomplete' : 'complete'}`}
          />
          <FieldLabel htmlFor={idStr}>
            {item.completed ? (
              <del className={`${textCls} cursor-pointer text-stone-400`}>{item.title}</del>
            ) : (
              <span className={`${textCls} cursor-pointer`}>{item.title}</span>
            )}
          </FieldLabel>
        </Field>
      </FieldGroup>

      <div>
        <Badge className={`${textCls} ${COLOR_MAP[item.priority]}`}>{item.priority}</Badge>
      </div>

      <div className="flex justify-end gap-2">
        <TaskModal variant="delete" task={item} onConfirm={(arg) => deleteTask(arg as number)}>
          <div aria-label={`Delete "${item.title}"`} role="button">
            <Trash />
          </div>
        </TaskModal>

        <TaskModal variant="edit" task={item} onConfirm={(arg) => updateTask(item.id, arg as Task)}>
          <div
            className="border-chart-2 bg-secondary text-primary"
            aria-label={`Edit "${item.title}"`}
            role="button"
          >
            <Pencil />
          </div>
        </TaskModal>
      </div>
    </motion.div>
  );
}
