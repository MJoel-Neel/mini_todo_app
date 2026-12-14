import { Moon, Sun } from 'lucide-react';
import { useLayoutEffect } from 'react';
import { useStyling } from '@/hooks/tasksHooks';
import { Setting } from './setting';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import ico from '@/assets/ico.svg';

export default function Navbar(): React.ReactElement {
  const { theme, setTheme } = useStyling();

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const label = theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme';

  const handleToggle = () => {
    const root = document.documentElement;
    root.classList.add('theme-transition');
    setTheme(theme === 'light' ? 'dark' : 'light');
    window.setTimeout(() => root.classList.remove('theme-transition'), 200);
  };

  return (
    <div className="bg-muted shadow-accent dark:shadow-accent-foreground flex justify-between border-b-2 px-6 py-3">
      <Link to="/" className="flex items-center gap-2">
        <img src={ico} className="h-5 w-5" alt="MiniTodoApp logo" />
        <h4 className="content-center font-bold">MiniTodoApp</h4>
      </Link>
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          aria-label={label}
          aria-pressed={theme === 'dark'}
          onClick={handleToggle}
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </Button>
        <Setting />
      </div>
    </div>
  );
}
