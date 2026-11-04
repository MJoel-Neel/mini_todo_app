import type { Task } from '../types.ts'
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Badge } from "@/components/ui/badge"
import { Trash, Pencil } from 'lucide-react';
import { useTaskStore } from '@/store/tasksStore.ts'
import TaskModal from '@/components/tasksDialog.tsx'
import { useStyling } from '@/hooks/tasksHooks.ts'
import { motion } from "motion/react"

interface TaskItemProps {
    item: Task;
}
interface ColorMap {
    Low: string;
    High: string;
    Mid: string;
}

export default function TaskItem({ item }: TaskItemProps) {
    const { deleteTask, toggleTask, updateTask } = useTaskStore()

    const handleCheckedChange = () => {
        toggleTask(item.id)
    };

    const { police } = useStyling()

    const colorMap: ColorMap = {
        High: 'bg-red-400/30 text-red-800 dark:text-red-300 border-red-800 dark:border-red-300',
        Mid: 'bg-blue-400/30 text-blue-800 dark:text-blue-300 border-blue-800 dark:border-blue-300',
        Low: 'bg-green-400/30 text-green-800 dark:text-green-300 border-green-800 dark:border-green-300',
    };


    return <motion.div
        layout
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ x: 100, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className='bg-secondary dark:bg-card 
        text-card-foreground rounded
         px-2 py-1 xl:py-2 items-center
    grid grid-cols-[6fr_3fr_3fr]'>
        <FieldGroup className="">
            <Field orientation="horizontal">
                <Checkbox
                    checked={item.completed}
                    onCheckedChange={handleCheckedChange}
                    className="cursor-pointer border-chart-1
                     rounded p-2" id={item.id.toString()} />
                <FieldLabel htmlFor={item.id.toString()}>
                    {item.completed ? 
                    <del className={`text-${police} text-stone-400 cursor-pointer`}>{item.title}</del>
                    :
                    <span className={`text-${police} cursor-pointer`}>{item.title}</span>
                    }
                </FieldLabel>
            </Field>
        </FieldGroup>

        <div className="">
            <Badge className={`text-${police} ${colorMap[item.priority] ?? ''}`} >{item.priority}</Badge>
        </div>

        <div className='flex gap-2 justify-end'>
            <TaskModal variant={'delete'} task={item}
                onConfirm={(id) => deleteTask(id as number)}>
                <div className=''>
                    <Trash />
                </div>
            </TaskModal>

            <TaskModal variant={'edit'} task={item}
                onConfirm={(task) => updateTask(item.id, task as Task)}>
                <div className='border-chart-2 bg-secondary text-primary'>
                    <Pencil />
                </div>
            </TaskModal>

        </div>
    </motion.div>
}