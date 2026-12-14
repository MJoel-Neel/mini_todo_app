import { ListTasksInterface } from '@/components/listTasksInterface';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Routes, BrowserRouter, Navigate } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <TooltipProvider>
        <Routes>
          <Route path="/" element={<ListTasksInterface />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </TooltipProvider>
    </BrowserRouter>
  );
}

export default App;
