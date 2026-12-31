import { Button } from "../../../../shared/components/Button/Button";
import { Card } from "../../../../shared/components/Card/Card";
import { Dropdown } from "../../../../shared/components/Dropdown/Dropdown";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { DropdownOption } from "../../../../shared/interfaces/menu";
import type { CheckSetupProps } from "../../interfaces/hullRuleCheck";
import "../../styles/CheckSetup.css";

export const CheckSetup = ({ ruleBooks, selectedRuleBookId, isChecking, onSelectRuleBook, onCheckAgain }: CheckSetupProps) => {
  const ruleBookOptions: DropdownOption[] = ruleBooks.map((ruleBook) => ({
    value: ruleBook.id,
    label: ruleBook.title,
    description: `${ruleBook.pageCount} pages`,
  }));
  const selectedRuleBook = ruleBooks.find((ruleBook) => ruleBook.id === selectedRuleBookId);

  return (
    <Card eyebrow="Check setup" title="Rule book" iconName="book" iconTone="agent">
      <div className="check-setup-rule-book-picker">
        <Dropdown
          menuTitle="Check against"
          iconName="book"
          buttonLabel={<span className="check-setup-rule-book-label">{selectedRuleBook?.title ?? "Pick a rule book"}</span>}
          options={ruleBookOptions}
          selectedValue={selectedRuleBookId}
          onSelect={onSelectRuleBook}
          alignment="start"
        />
        {selectedRuleBook ? <span className="check-setup-rule-book-pages">{selectedRuleBook.pageCount} pages</span> : null}
      </div>
      <Button variant="glass" className="check-setup-run" disabled={isChecking} onClick={onCheckAgain}>
        <StudioIcon name="retry" />
        {isChecking ? "Checking the drawing…" : "Check again"}
      </Button>
    </Card>
  );
};
