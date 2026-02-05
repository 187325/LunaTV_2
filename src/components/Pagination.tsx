/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  disabled = false,
}) => {
  // 生成显示的页码数组
  const generatePageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      // 如果总页数小于等于最大可见页数，显示所有页码
      for (let i = 0; i < totalPages; i++) {
        pages.push(i);
      }
    } else {
      // 显示当前页附近的页码，以及首尾页
      pages.push(0); // 首页

      // 计算中间显示的页码范围
      const start = Math.max(1, currentPage - 1);
      const end = Math.min(totalPages - 2, currentPage + 1);

      // 如果当前页靠近首页，显示更多后面的页码
      if (currentPage <= 2) {
        for (let i = 1; i < Math.min(4, totalPages - 1); i++) {
          pages.push(i);
        }
      } 
      // 如果当前页靠近末页，显示更多前面的页码
      else if (currentPage >= totalPages - 3) {
        for (let i = totalPages - 4; i < totalPages - 1; i++) {
          pages.push(i);
        }
      }
      // 否则显示当前页前后的页码
      else {
        for (let i = start; i <= end; i++) {
          pages.push(i);
        }
      }

      pages.push(totalPages - 1); // 末页

      // 去重并排序
      return Array.from(new Set(pages)).sort((a, b) => a - b);
    }
    return pages;
  };

  const pageNumbers = generatePageNumbers();

  const handlePageClick = (page: number) => {
    if (page >= 0 && page < totalPages && page !== currentPage && !disabled) {
      onPageChange(page);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0 && !disabled) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages - 1 && !disabled) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className='flex items-center justify-center gap-2 py-8'>
      {/* 上一页按钮 */}
      <button
        onClick={handlePrevPage}
        disabled={currentPage === 0 || disabled}
        className={`flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200 ${currentPage === 0 || disabled
          ? 'bg-gray-200 text-gray-400 cursor-not-allowed dark:bg-gray-700 dark:text-gray-500'
          : 'bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'}`}
      >
        <ChevronLeft className='w-5 h-5' />
      </button>

      {/* 页码按钮 */}
      {pageNumbers.map((page, index) => {
        // 检查是否需要显示省略号
        const prevPage = pageNumbers[index - 1];
        const showEllipsis = index > 0 && page - prevPage > 1;

        return (
          <>
            {showEllipsis && (
              <span className='px-2 text-gray-500 dark:text-gray-400'>...</span>
            )}
            <button
              key={page}
              onClick={() => handlePageClick(page)}
              disabled={disabled}
              className={`w-10 h-10 rounded-full transition-all duration-200 ${currentPage === page
                ? 'bg-green-500 text-white font-medium'
                : disabled
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed dark:bg-gray-700 dark:text-gray-500'
                : 'bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'}`}
            >
              {page + 1}
            </button>
          </>
        );
      })}

      {/* 下一页按钮 */}
      <button
        onClick={handleNextPage}
        disabled={currentPage === totalPages - 1 || disabled}
        className={`flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200 ${currentPage === totalPages - 1 || disabled
          ? 'bg-gray-200 text-gray-400 cursor-not-allowed dark:bg-gray-700 dark:text-gray-500'
          : 'bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'}`}
      >
        <ChevronRight className='w-5 h-5' />
      </button>

      {/* 页码信息 */}
      <div className='ml-4 text-sm text-gray-500 dark:text-gray-400'>
        第 {currentPage + 1} / {totalPages} 页
      </div>
    </div>
  );
};

export default Pagination;