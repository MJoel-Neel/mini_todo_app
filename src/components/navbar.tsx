import { Moon, Sun } from 'lucide-react';
import { useEffect } from 'react';
import type { Theme } from '@/types.ts';
import { useStyling } from '@/hooks/tasksHooks.ts';
import { Setting } from './setting';
import { Link } from 'react-router-dom'
import ico from '@/assets/ico.svg'

export default function Navbar(): React.ReactElement {
    const { theme, setTheme } = useStyling()
    
    const handleThemeChange = (theme: Theme) => {
        setTheme(theme)
    }

    useEffect(() => {
        const root = document.documentElement;
        root.className = theme;
        document.body.className ='text-lg'

    }, [theme])

    return (
        <div className="
        bg-muted border-b-2 shadow-accent dark:shadow-accent-foreground
        py-3 px-6 flex justify-between ">
            <Link to='/' className='flex gap-2 items-center'>
                <img src={ico} className='w-5 h-5 ' 
                alt="logo" />
                <h4 className="content-center font-bold">MiniTodoApp</h4>
            </Link>
            <div className='flex gap-3'>
                {
                    theme === 'light' ?
                        <div className='content-center
                        cursor-pointer'
                            onClick={() => handleThemeChange('dark')}>
                            <Moon size={20} />
                        </div>

                        :
                        <div className='content-center 
                        cursor-pointer'
                            onClick={() => handleThemeChange('light')}>
                            <Sun />
                        </div>

                }

                <Setting />
            </div>

        </div>




    )
}