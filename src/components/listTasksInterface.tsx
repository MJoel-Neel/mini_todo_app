import Navbar from './navbar';
import FilterBar from './filterBar';
import { TaskList } from './taskList';
import { TaskPagination } from './pagination';
import FootBar from './footBar';
import { Toaster } from '@/components/ui/sonner';
import { ErrorAlert } from './errorAlert';

export const ListTasksInterface: React.FC = () => {
  return (
    <div className="flex min-h-dvh flex-col">
      <Toaster />
      <ErrorAlert />

      <header>
        <Navbar />
      </header>

      <main className="mx-auto w-full flex-1 pt-10 sm:pt-20 lg:max-w-8/10 2xl:max-w-7/10">
        <div className="mx-5 mt-2">
          <FilterBar />
        </div>
        <div className="mt-3">
          <TaskList />
        </div>
        <div className="bg-card mx-auto my-3 mb-10 w-fit p-2">
          <TaskPagination />
        </div>
      </main>

      <footer>
        <FootBar />
      </footer>
    </div>
  );
};
