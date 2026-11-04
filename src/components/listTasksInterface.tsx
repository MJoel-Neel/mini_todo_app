import Navbar from './navbar.tsx'
import FilterBar from './filterBar.tsx'
import { TaskList } from './taskList.tsx'
import type React from 'react'
import { TaskPagination } from './pagination.tsx'
import FootBar from './footBar.tsx'
import { Toaster } from "@/components/ui/sonner"
import { ErrorAlert } from './errorAlert.tsx'
import { useLoading } from '@/hooks/tasksHooks.ts';
import { TaskSkeleton } from './tasksSkeleton.tsx';
import { useEffect } from 'react'

export const ListTasksInterface: React.FC = () => {
    const { isLoading, setLoading } = useLoading()

    useEffect(() => {
        const load = async () => {
            setLoading(true);
            await new Promise((resolve) => setTimeout(resolve, 800));
            setLoading(false);
        };
        load();
    }, [])


    return <div className="min-h-screen relative">
        <Toaster />
        <ErrorAlert />

        <header > <Navbar /></header>
        <div className='pt-10 sm:pt-20
        lg:max-w-8/10 m-auto
        2xl:max-w-7/10 '>
            <div className="m-auto mx-5 mt-2">
                <FilterBar />
            </div>
            <div className='mt-3'>
                {isLoading ? <TaskSkeleton />
                    :
                    <TaskList />
                }
            </div>
            <div className='mb-10 w-fit backdrop-blur-md bg-card p-2 my-3 m-auto'>
                {!isLoading && <TaskPagination />}
            </div>
        </div> 
        <footer className='absolute bottom-0 w-full'>
            <FootBar />
        </footer>
    </div>

}