import { ListTasksInterface } from '@/components/listTasksInterface.tsx'
import { TooltipProvider } from "@/components/ui/tooltip"
import { Route, Routes, BrowserRouter, Navigate } from 'react-router-dom'


function App() {
  return <BrowserRouter>
  <Routes>
  <Route path='/' element={ <TooltipProvider> 
    <ListTasksInterface />
  </TooltipProvider>}  />
  <Route path='*' element={<Navigate to={'/'} replace />} />
  </Routes>
</BrowserRouter>
}

export default App
