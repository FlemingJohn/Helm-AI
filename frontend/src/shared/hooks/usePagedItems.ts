import { useState } from "react";

export const usePagedItems = <ItemType,>(items: ItemType[], pageSizeOptions: number[]) => {
  const [pageSize, setPageSize] = useState(pageSizeOptions[0] ?? 6);
  const [pageIndex, setPageIndex] = useState(0);

  const lastPageIndex = Math.max(0, Math.ceil(items.length / pageSize) - 1);
  const currentPageIndex = Math.min(pageIndex, lastPageIndex);
  const pageStart = currentPageIndex * pageSize;
  const pageItems = items.slice(pageStart, pageStart + pageSize);
  const smallestPageSize = pageSizeOptions[0] ?? pageSize;

  const changePageSize = (newPageSize: number) => {
    setPageSize(newPageSize);
    setPageIndex(0);
  };

  return {
    pageItems,
    hasPages: items.length > smallestPageSize,
    pagination: {
      firstNumber: items.length === 0 ? 0 : pageStart + 1,
      lastNumber: pageStart + pageItems.length,
      totalCount: items.length,
      pageSize,
      pageSizeOptions,
      canGoBack: currentPageIndex > 0,
      canGoForward: currentPageIndex < lastPageIndex,
      onPageSizeChange: changePageSize,
      onPrevious: () => setPageIndex(Math.max(0, currentPageIndex - 1)),
      onNext: () => setPageIndex(Math.min(lastPageIndex, currentPageIndex + 1)),
    },
  };
};
