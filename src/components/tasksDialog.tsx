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
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import type { Priority, Task } from "@/types"
import { useState } from "react"
import { Trash2Icon, Pencil, ClipboardPlus } from "lucide-react"
import { Label } from '@/components/ui/label'
import { useStyling } from '@/hooks/tasksHooks.ts'
import { toast } from "sonner"


interface TaskModalProps {
    variant: "create" | "edit" | "delete" | "deleteAll";
    children: React.ReactNode;
    onConfirm: (task: Task | number) => void;
    task?: Partial<Task>;
}
export default function TaskModal({ variant, children, onConfirm, task }: TaskModalProps) {
    const isDelete = variant === 'delete'
    const isCreate = variant === 'create'
    const isEdit = variant === 'edit'
    const isDeleteAll = variant === 'deleteAll'

    const [content, setContent] = useState<string>(task?.content || '')
    const [title, setTitle] = useState<string>(task?.title || '')
    const [priority, setPriority] = useState<Priority>(task?.priority || 'Low')
    const resetForm = () => {
        setContent(task?.content || '');
        setTitle(task?.title || '');
        setPriority(task?.priority || 'Low');
    };

    const onCancel = () => {
        resetForm();
        setTimeout(() => toast.warning("Action Canceled", { position: 'top-center' })
            , 500)
    };


    const handleConfirm = async () => {
        let confirmArg: Task | number | undefined;
        if (variant === 'deleteAll') confirmArg = undefined
        if (variant === 'delete') {
            if (!task?.id) throw new Error('Task id missing for delete');
            confirmArg = task.id;
        } else {
            const newTask: Task = {
                id: task?.id || Date.now(), 
                title,
                priority,
                content,
                completed: task?.completed || false,
                create_at: task?.create_at || new Date().toISOString(),
            };
            confirmArg = newTask;
        }

        await onConfirm(confirmArg);
        resetForm();
        
    };

    const { police } = useStyling()


    const titleText = isDelete ? 'Delete ?' : isEdit ? 'Edit' : isCreate ? 'Create' : 'Delete All ?'
    const descriptionText = isDelete ? "this action cannot be undone. This will permanently delete your task from local storage." :
        isEdit ? 'Here, you gonna Edit your task' :
            isCreate ? 'Here, you gonna create a new task' :
                'this action cannot be undone. This will permanently delete all selected tasks'



    return (<AlertDialog>
        <AlertDialogTrigger asChild
            className={`cursor-pointer 
                ${isDeleteAll && 'cursor-pointer bg-red-600/70 dark:bg-red-600/70 text-accent dark:text-accent-foreground'}
        ${isDelete && 'bg-primary text-primary-foreground hover:text-primary dark:bg-primary-foreground dark:text-primary dark:hover:text-primary-foreground'}`}>
            <Button variant="outline" className="" > {children} </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
            <AlertDialogHeader
                className={`${isDelete || isDeleteAll ? "flex flex-col" : ''}`}>
                {(isDelete || isDeleteAll) &&
                    <AlertDialogMedia
                        className="bg-destructive/10
                 text-destructive m-auto
                 dark:bg-destructive/20 
                 dark:text-destructive">
                        <Trash2Icon />
                    </AlertDialogMedia>
                }
                {isEdit && <AlertDialogMedia
                    className="bg-blue-500/10
                 text-blue-500 m-auto
                 dark:bg-blue-500/20 
                 dark:text-blue-500">
                    <Pencil />
                </AlertDialogMedia>}

                {isCreate && <AlertDialogMedia
                    className="bg-green-500/10
                 text-green-500 m-auto
                 dark:bg-green-500/20 
                 dark:text-green-500">
                    <ClipboardPlus />
                </AlertDialogMedia>}

                <AlertDialogTitle className={`text-${police} ${isDelete || isDeleteAll ? 'm-auto mb-2' : ''}`}> {titleText} </AlertDialogTitle>
                <AlertDialogDescription className={`text-${police} ${isDelete || isDeleteAll ? 'text-center m-auto mb-2' : ''}`}>
                    {descriptionText}
                </AlertDialogDescription>

            </AlertDialogHeader>

            {(!isDelete && !isDeleteAll) && <div>
                <div className="grid.grid-cols-[4fr, 2fr]">
                    <div className="">
                        <Label className={`mb-2 text-${police}`} htmlFor="title">Title</Label>
                        <Input placeholder="Title (min 3 chars)" id="title"
                            className={`text-${police} py-5 mb-3`}
                            value={title} onChange={(e) => setTitle(e.target.value.trim())} />
                    </div>

                    <div className="flex justify-end">
                        <Select value={priority} onValueChange={(val) => setPriority(val as Priority)}>
                            <SelectTrigger className={`mb-2 text-${police}`}>
                                <SelectValue placeholder='priority' />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Priority</SelectLabel>
                                    <SelectItem value="High" className="text-destructive">High</SelectItem>
                                    <SelectItem value="Mid" className="text-blue-800">Mid</SelectItem>
                                    <SelectItem value="Low" className="text-green-800">Low</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="">
                    <Label className={`mb-2 text-${police}`} htmlFor="content">Content</Label>
                    <Textarea id="content" placeholder="Type your content here."
                        className={`text-${police}`}
                        value={content} onChange={(e) => setContent(e.target.value.trim())} />
                </div>

            </div>
            }
            <AlertDialogFooter>
                <AlertDialogCancel onClick={onCancel} >
                    <span className={`text-${police}`}>Cancel</span>
                </AlertDialogCancel>
                <AlertDialogAction onClick={handleConfirm} variant={`${(isDelete || isDeleteAll) ? 'destructive' : 'default'}`}>
                    <span className={`text-${police}`}>
                        {isDelete ? 'Delete' : isCreate ? 'Create' : isEdit ? 'Save' : 'Delete All'}
                    </span>
                </AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>)
}
