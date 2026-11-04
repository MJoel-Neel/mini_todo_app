import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination"
import useTasks, { useFilteredTasks } from '@/hooks/tasksHooks.ts';
import { useEffect, useMemo, Fragment } from "react";
import { useStyling } from '@/hooks/tasksHooks.ts'



export function TaskPagination() {
    const { search, priority, page, setPage } = useTasks()
    const { maxNumberPage } = useFilteredTasks({ search, priority, page })
    const { police } = useStyling()

    const handlePageChange = useMemo(() => (newPage: number) => {
        if (newPage >= 1 && newPage <= maxNumberPage) {
            setPage(newPage);
        }
    }, [maxNumberPage])

    useEffect(() => {
        if (maxNumberPage === 1 && page !== 1) {
            setPage(1);
        }
    }, [maxNumberPage, page, setPage]);

    if (maxNumberPage <= 0) return null;


    return (<Pagination className="">
        <PaginationContent>
            <PaginationItem>
                <PaginationPrevious
                    href="#"
                    onClick={(e) => {
                        e.preventDefault();
                        handlePageChange(page - 1);
                    }}
                    className={page <= 1 ? 'pointer-events-none opacity-50' : ''}
                />
            </PaginationItem>

            {Array.from({ length: maxNumberPage }, (_, i) => i + 1).filter(
                (p) => p == 1 || p == maxNumberPage || Math.abs(p - page) <= 1
            ).map((pageNum, index, Array) => {
                return <Fragment key={pageNum}>
                {((Array[index] - Array[index-1]) > 1 ) ?
                    <PaginationItem >
                        <PaginationLink
                            className={`text-${police}`}
                            isActive={false}
                        >  ...
                        </PaginationLink>
                    </PaginationItem> : ''}
                
                
                <PaginationItem key={pageNum} >
                    <PaginationLink
                        href="#"
                        className={`text-${police}`}
                        onClick={(e) => {
                            e.preventDefault();
                            handlePageChange(pageNum);
                        }}
                        isActive={pageNum === page}
                    >
                        {pageNum}
                    </PaginationLink>
                </PaginationItem>
                </Fragment>
            })

            }

            <PaginationItem>
                <PaginationNext
                    href="#"
                    onClick={(e) => {
                        e.preventDefault();
                        handlePageChange(page + 1);
                    }}
                    className={page >= maxNumberPage ? 'pointer-events-none opacity-50' : ''}
                />
            </PaginationItem>
        </PaginationContent>
    </Pagination>
    )
}
