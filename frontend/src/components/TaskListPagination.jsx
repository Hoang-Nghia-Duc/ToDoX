import React from 'react'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { cn } from '@/lib/utils'
import { visivleTaskLimit } from '@/lib/data'

const TaskListPagination = ({ handlePrevPage, handleNextPage, page, totalPages, onPageChange }) => {
  const generalPages = () => {
    const pages = [];

    if (totalPages <= 4) {
      // hiện toàn bộ
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (page < 2) {
        pages.push(1, 2, 3, "...", totalPages);
      } else if (page >= totalPages - 1) {
        pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, "...", page, "...", totalPages);
      }
    }
    return pages;
  };

  const pagesToDisplay = generalPages();

  
  return (
    <div className='flex justify-center mt-4'>
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious 
            onClick={page === 1 ? undefined : handlePrevPage} 
            className={cn(
              'cursor-pointer', 
              page === 1 ? "opacity-50 pointer-events-none" : ""
            )}
          />
        </PaginationItem>
          {pagesToDisplay.map((pageNum, index) => (
            <PaginationItem key={index}>
              {pageNum === "..." ? (
                <PaginationEllipsis />
              ) : (
                <PaginationLink 
                  href="#"
                  isActive={pageNum === page}
                  onClick={() => onPageChange(pageNum)}
                >
                  {pageNum}
                </PaginationLink>
              )}
            </PaginationItem>
          ))}
        
        <PaginationItem>
          <PaginationNext 
            onClick={page === totalPages ? undefined : handleNextPage}
            className={cn(
              'cursor-pointer', 
              page === totalPages ? "opacity-50 pointer-events-none" : ""
            )}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
    </div>
  )
}

export default TaskListPagination