import TaskItem from './taskItem.tsx'
import { Checkbox } from "@/components/ui/checkbox"
import { Trash, RotateCcw } from 'lucide-react';
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import useTasks, { useFilteredTasks } from '@/hooks/tasksHooks.ts';
import { Plus } from 'lucide-react'
import TaskModal from '@/components/tasksDialog.tsx'
import type { Task } from '@/types.ts';
import { Button } from '@base-ui/react';
import { EmptyTasks } from './emptyTasks.tsx';
import { toast } from "sonner"
import { useLoading } from '@/hooks/tasksHooks.ts';
import { AnimatePresence } from "motion/react"


export function TaskList() {
    const { search, priority, page, setSearch, setPriority, createTask, setTask } = useTasks()
    let tasks = useFilteredTasks({ search, priority, page }).currentPageData
    const { toggleAll, deleteAll, isAllSelected, isSelectedExist, isTask } = useFilteredTasks({ search, priority, page })

    const handleToggle = (newCheked: boolean) => {
        toggleAll(newCheked)
    }

    const { setLoading } = useLoading()

    const refreshTask = async () => {
        setLoading(true)
        setTask()
        setSearch('')
        setPriority('')
        await new Promise((resolve) => setTimeout(resolve, 600));
        setLoading(false);
        setTimeout(() => toast.success("Page has been refreshed", { position: 'top-center' })
            , 500)
    }



    return <div
        className="w-15/16 m-auto
    ">
        <div className=" flex justify-between items-center">

            <div className='flex w-3/10 justify-start items-center gap-3 
            ml-10 content-center h-fit'>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Checkbox
                            checked={isAllSelected}
                            onCheckedChange={handleToggle}
                            className="cursor-pointer py-2 px-2 border-chart-2" />
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Select all</p>
                    </TooltipContent>
                </Tooltip>

                <Tooltip>
                    <TooltipTrigger asChild>
                        <div>
                            {isSelectedExist ? <TaskModal variant={'deleteAll'}
                                onConfirm={deleteAll}>
                                <Trash className="border-chart-2 " />
                            </TaskModal> :
                                <Button className='cursor-not-allowed
                                p-2 bg-border rounded'>
                                    <Trash className="" strokeWidth={1} size={22} />
                                </Button>
                            }
                        </div>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Delect all selected</p>
                    </TooltipContent>
                </Tooltip>


                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button onClick={refreshTask} className="cursor-pointer rounded 
                        p-2 bg-border" >
                            <RotateCcw size={22} strokeWidth={0.8} />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Refresh</p>
                    </TooltipContent>
                </Tooltip>

            </div>

            <Tooltip >
                <TooltipTrigger asChild>
                    <div className='cursor-pointer flex justify-end pr-5'>
                        <TaskModal variant={'create'}
                            onConfirm={(task) => createTask(task as Task)}>
                            <Plus strokeWidth={1}
                                className='text-blue-600 min-w-10 min-h-10 cursor-pointer' />
                        </TaskModal>
                    </div>
                </TooltipTrigger>
                <TooltipContent>
                    <p>Add new task</p>
                </TooltipContent>
            </Tooltip>
        </div>



        {isTask && <div className="mt-5 p-2
        grid grid-cols-1 gap-5">
            <AnimatePresence mode='wait' >
            {tasks.map(task => {
                return (
                    <TaskItem key={task.id} item={task} />
                )
            })}
             </AnimatePresence>
        </div>

        }
        <EmptyTasks />


    </div>
}