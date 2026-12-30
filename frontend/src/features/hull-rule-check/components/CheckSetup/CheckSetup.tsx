import { Button } from "../../../../shared/components/Button/Button";
import { Card } from "../../../../shared/components/Card/Card";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { RadioMark } from "../../../../shared/components/RadioMark/RadioMark";
import type { CheckSetupProps } from "../../interfaces/hullRuleCheck";
import "../../styles/CheckSetup.css";

export const CheckSetup = ({ complianceCheck, ruleBooks, selectedRuleBookId, onSelectRuleBook }: CheckSetupProps) => (
  <Card eyebrow="Check setup" title="What Helm checked">
    <p className="check-setup-label">Drawing</p>
    <div className="check-setup-file">
      <StudioIcon name="drawing" />
      <span className="check-setup-file-name">{complianceCheck.documentName}</span>
      <button type="button" className="check-setup-replace">
        Replace
      </button>
    </div>
    <p className="check-setup-label">Rule book</p>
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
    <Button variant="glass" className="check-setup-run">
      <StudioIcon name="retry" />
      Check again
    </Button>
  </Card>
);
