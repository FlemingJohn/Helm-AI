import { Button } from "../../../../shared/components/Button/Button";
import { Card } from "../../../../shared/components/Card/Card";
import { RadioMark } from "../../../../shared/components/RadioMark/RadioMark";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { CheckSetupProps } from "../../interfaces/hullRuleCheck";
import "../../styles/CheckSetup.css";

export const CheckSetup = ({ ruleBooks, selectedRuleBookId, isChecking, onSelectRuleBook, onCheckAgain }: CheckSetupProps) => (
  <Card eyebrow="Check setup" title="Rule book" iconName="book" iconTone="agent">
    <div className="check-setup-rule-books" role="radiogroup" aria-label="Rule book">
      {ruleBooks.map((ruleBook) => {
        const isSelected = ruleBook.id === selectedRuleBookId;
        return (
          <button
            key={ruleBook.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            className={isSelected ? "check-setup-rule-book check-setup-rule-book-selected" : "check-setup-rule-book"}
            onClick={() => onSelectRuleBook(ruleBook.id)}
          >
            <RadioMark isSelected={isSelected} />
            <span>
              <span className="check-setup-rule-book-title">{ruleBook.title}</span>
              <span className="check-setup-rule-book-pages">{ruleBook.pageCount} pages</span>
            </span>
          </button>
        );
      })}
    </div>
    <Button variant="glass" className="check-setup-run" disabled={isChecking} onClick={onCheckAgain}>
      <StudioIcon name="retry" />
      {isChecking ? "Checking the drawing…" : "Check again"}
    </Button>
  </Card>
);
