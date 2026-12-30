export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface FaqItemProps {
  entry: FaqEntry;
  isOpen: boolean;
  onToggle: () => void;
}
