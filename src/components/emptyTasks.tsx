import { IconFolderCode } from "@tabler/icons-react"
import TaskModal from '@/components/tasksDialog.tsx'
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty"
import useTasks, { useFilteredTasks } from '@/hooks/tasksHooks.ts';
import { BrushCleaning } from 'lucide-react'
import type { Task } from "@/types.ts";


export function EmptyTasks() {
    const { search, priority, page, createTask, tasks } = useTasks()
    const { isTask } = useFilteredTasks({ search, priority, page })


    if(tasks.length === 0) {
        return (
        <Empty>
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <IconFolderCode />
                </EmptyMedia>
                <EmptyTitle>No Tasks Yet</EmptyTitle>
                <EmptyDescription>
                    You haven&apos;t created any task yet. Get started by creating
                    your first task.
                </EmptyDescription>
            </EmptyHeader>
            <EmptyContent className="flex-row justify-center gap-2">
                <TaskModal variant={'create'}
                    onConfirm={(task) => createTask(task as Task)}>
                    <div>Create Task</div>
                </TaskModal>

            </EmptyContent>
        </Empty>
    )
    }

    if (!isTask) {
        return <div className='mt-10 w-full text-sm
        text-stone-600 text-center'>
            <div className='mb-5
            flex justify-center text-blue-700'>
                <BrushCleaning size={100} strokeWidth={0.3} />
            </div>
            <p className='mb-2' >Could you suggest an alternative filter for me?</p>
            <p>There is no task matching your filter now.</p>
        </div>
    }

    return ''
}