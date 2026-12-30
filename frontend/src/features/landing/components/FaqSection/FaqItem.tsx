import type { FaqItemProps } from "../../interfaces/faq";

export const FaqItem = ({ entry, isOpen, onToggle }: FaqItemProps) => (
  <div className={isOpen ? "faq-item faq-item-open" : "faq-item"}>
    <button type="button" className="faq-item-question" aria-expanded={isOpen} onClick={onToggle}>
      {entry.question}
      <span className="faq-item-sign" aria-hidden="true" />
    </button>
    <div className="faq-item-answer">
      <p>{entry.answer}</p>
    </div>
  </div>
);
