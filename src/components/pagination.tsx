import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import useTasks, { useFilteredTasks, useStyling } from '@/hooks/tasksHooks';
import { sizeClass } from '@/lib/typography';
import { useEffect, useCallback } from 'react';

function buildPages(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set<number>([1, total, current, current - 1, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out: (number | 'ellipsis')[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push('ellipsis');
    out.push(p);
  });
  return out;
}

export function TaskPagination() {
  const { search, priority, page, setPage } = useTasks();
  const { maxNumberPage } = useFilteredTasks({ search, priority, page });
  const { police } = useStyling();
  const textCls = sizeClass(police);

  useEffect(() => {
    if (page > maxNumberPage) setPage(maxNumberPage);
  }, [page, maxNumberPage, setPage]);

  const goto = useCallback(
    (newPage: number) => {
      if (newPage >= 1 && newPage <= maxNumberPage) setPage(newPage);
    },
    [maxNumberPage, setPage]
  );

  if (maxNumberPage <= 0) return null;

  const pages = buildPages(page, maxNumberPage);

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href="#"
            onClick={(e) => {
              e.preventDefault();
              goto(page - 1);
            }}
            aria-disabled={page <= 1}
            className={page <= 1 ? 'pointer-events-none opacity-50' : ''}
          />
        </PaginationItem>

        {pages.map((p, i) =>
          p === 'ellipsis' ? (
            <PaginationItem key={`e-${i}`}>
              <span className={`${textCls} text-muted-foreground px-2`} aria-hidden>
                …
              </span>
            </PaginationItem>
          ) : (
            <PaginationItem key={p}>
              <PaginationLink
                href="#"
                className={textCls}
                onClick={(e) => {
                  e.preventDefault();
                  goto(p);
                }}
                isActive={p === page}
              >
                {p}
              </PaginationLink>
            </PaginationItem>
          )
        )}

        <PaginationItem>
          <PaginationNext
            href="#"
            onClick={(e) => {
              e.preventDefault();
              goto(page + 1);
            }}
            aria-disabled={page >= maxNumberPage}
            className={page >= maxNumberPage ? 'pointer-events-none opacity-50' : ''}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
