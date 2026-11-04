// components/ErrorAlert.tsx
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useTasksError } from '@/hooks/tasksHooks.ts';
import { X, Bug } from 'lucide-react';
import { useEffect } from 'react';

export function ErrorAlert() {
    
  const { error, clearError } = useTasksError() ;

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => clearError(), 3000);
      return () => clearTimeout(timer);
    }
  }, [error, clearError]);

  if (!error) return null;

  return (
    <div className="fixed  top-4 md:right-4  z-50 max-w-md w-full animate-in slide-in-from-top-2">
      <Alert variant="destructive" className="shadow-lg">
        <AlertTitle className="flex items-center justify-between">
          <div className='flex gap-3 font-bold items-center'>
          <Bug />
          <span>Error</span>
          </div>
          <button onClick={clearError}  className="text-destructive-foreground hover:opacity-70">
            <X className="h-4 w-4" />
          </button>
        </AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    </div>
  );
}