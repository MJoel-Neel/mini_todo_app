import { TaskError } from '@/errors/tasksError';
import type { Task } from '@/types';

export function validateTask(input: Pick<Task, 'title'>): void {
  const title = input.title.trim();
  if (title.length < 3) {
    throw new TaskError('Title must be at least 3 characters long.');
  }
  if (title.length > 200) {
    throw new TaskError('Title must be 200 characters or fewer.');
  }
}
