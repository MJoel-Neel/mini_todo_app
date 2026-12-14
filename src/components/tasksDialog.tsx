import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogMedia,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { Priority, Task } from '@/types';
import { useState } from 'react';
import { Trash2Icon, Pencil, ClipboardPlus } from 'lucide-react';
import { useStyling } from '@/hooks/tasksHooks';
import { sizeClass } from '@/lib/typography';
import { generateId } from '@/lib/id';

interface TaskModalProps {
  variant: 'create' | 'edit' | 'delete' | 'deleteAll';
  children: React.ReactNode;
  onConfirm: (arg?: Task | number) => void | Promise<void>;
  task?: Partial<Task>;
}

export default function TaskModal({ variant, children, onConfirm, task }: TaskModalProps) {
  const isDelete = variant === 'delete';
  const isCreate = variant === 'create';
  const isEdit = variant === 'edit';
  const isDeleteAll = variant === 'deleteAll';

  const [content, setContent] = useState<string>(task?.content ?? '');
  const [title, setTitle] = useState<string>(task?.title ?? '');
  const [priority, setPriority] = useState<Priority>(task?.priority ?? 'Low');

  const resetForm = () => {
    setContent(task?.content ?? '');
    setTitle(task?.title ?? '');
    setPriority(task?.priority ?? 'Low');
  };

  const handleConfirm = async () => {
    switch (variant) {
      case 'deleteAll': {
        await onConfirm();
        return;
      }
      case 'delete': {
        if (task?.id === undefined) return;
        await onConfirm(task.id);
        return;
      }
      case 'create':
      case 'edit': {
        const trimmedTitle = title.trim();
        const trimmedContent = content.trim();
        const newTask: Task = {
          id: task?.id ?? generateId(),
          title: trimmedTitle,
          priority,
          content: trimmedContent,
          completed: task?.completed ?? false,
          createdAt: task?.createdAt ?? new Date().toISOString(),
        };
        await onConfirm(newTask);
        resetForm();
        return;
      }
    }
  };

  const { police } = useStyling();
  const textCls = sizeClass(police);

  const titleText = isDelete ? 'Delete?' : isEdit ? 'Edit' : isCreate ? 'Create' : 'Delete All?';
  const descriptionText = isDelete
    ? 'This action cannot be undone. This will permanently delete your task from local storage.'
    : isEdit
      ? 'Edit your task.'
      : isCreate
        ? 'Create a new task.'
        : 'This action cannot be undone. This will permanently delete all completed tasks on this page.';

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="outline"
          className={
            isDeleteAll
              ? 'text-accent dark:text-accent-foreground bg-red-600/70 dark:bg-red-600/70'
              : isDelete
                ? 'bg-primary text-primary-foreground hover:text-primary dark:bg-primary-foreground dark:text-primary'
                : ''
          }
        >
          {children}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader className={isDelete || isDeleteAll ? 'flex flex-col' : ''}>
          {(isDelete || isDeleteAll) && (
            <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 m-auto">
              <Trash2Icon />
            </AlertDialogMedia>
          )}
          {isEdit && (
            <AlertDialogMedia className="m-auto bg-blue-500/10 text-blue-500">
              <Pencil />
            </AlertDialogMedia>
          )}
          {isCreate && (
            <AlertDialogMedia className="m-auto bg-green-500/10 text-green-500">
              <ClipboardPlus />
            </AlertDialogMedia>
          )}

          <AlertDialogTitle
            className={`${textCls} ${isDelete || isDeleteAll ? 'm-auto mb-2' : ''}`}
          >
            {titleText}
          </AlertDialogTitle>
          <AlertDialogDescription
            className={`${textCls} ${isDelete || isDeleteAll ? 'm-auto mb-2 text-center' : ''}`}
          >
            {descriptionText}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {!isDelete && !isDeleteAll && (
          <div>
            <div className="grid grid-cols-[4fr_2fr] gap-3">
              <div>
                <Label className={`mb-2 ${textCls}`} htmlFor="title">
                  Title
                </Label>
                <Input
                  placeholder="Title (min 3 chars)"
                  id="title"
                  className={`py-5 ${textCls}`}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div className="flex flex-col">
                <Label className={`mb-2 ${textCls}`}>Priority</Label>
                <Select value={priority} onValueChange={(val) => setPriority(val as Priority)}>
                  <SelectTrigger className={`${textCls}`}>
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Priority</SelectLabel>
                      <SelectItem value="High" className="text-destructive">
                        High
                      </SelectItem>
                      <SelectItem value="Mid" className="text-blue-800">
                        Mid
                      </SelectItem>
                      <SelectItem value="Low" className="text-green-800">
                        Low
                      </SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="mt-3">
              <Label className={`mb-2 ${textCls}`} htmlFor="content">
                Content
              </Label>
              <Textarea
                id="content"
                placeholder="Type your content here."
                className={`${textCls}`}
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
          </div>
        )}

        <AlertDialogFooter>
          <AlertDialogCancel>
            <span className={`${textCls}`}>Cancel</span>
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirm}
            variant={isDelete || isDeleteAll ? 'destructive' : 'default'}
          >
            <span className={`${textCls}`}>
              {isDelete ? 'Delete' : isCreate ? 'Create' : isEdit ? 'Save' : 'Delete All'}
            </span>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
