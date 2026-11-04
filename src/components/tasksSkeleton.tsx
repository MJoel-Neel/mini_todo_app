import { Skeleton } from '@/components/ui/skeleton';

export function TaskSkeleton() {
  return (<div className="">
    <div className="flex justify-between mb-7 px-5">
      <div className='flex gap-2'>
        <Skeleton className="w-10 h-10 rounded" />
        <Skeleton className="w-10 h-10 rounded" />
        <Skeleton className="w-10 h-10 rounded" />
      </div>
      <Skeleton className="w-20 h-10 rounded" />
    </div>

    <div>
      {Array.from({ length: 4 }).map((_, i) => {
        return <div key={i}
          className="gap-2 p-3 flex
          justify-evenly items-center">
          <Skeleton className='h-10 w-10 rounded-full' />
          <Skeleton className="h-5 w-5/10" />
          <div className='flex gap-3'>
            <Skeleton className="h-10 w-10" />
            <Skeleton className="h-10 w-10" />
          </div>
        </div>
      })
      }
    </div>

    <div className='flex justify-center gap-1 mt-10'>
      <Skeleton className="h-10 w-10" />
      <Skeleton className="h-10 w-10" />
      <Skeleton className="h-10 w-10" />
      <Skeleton className="h-10 w-10" />
      <Skeleton className="h-10 w-10" />
    </div>

  </div>
  );
}