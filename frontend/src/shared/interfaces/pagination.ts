export interface PaginationProps {
  unitLabel: string;
  firstNumber: number;
  lastNumber: number;
  totalCount: number;
  pageSize: number;
  pageSizeOptions: number[];
  canGoBack: boolean;
  canGoForward: boolean;
  onPageSizeChange: (pageSize: number) => void;
  onPrevious: () => void;
  onNext: () => void;
}
