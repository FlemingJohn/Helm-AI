import { Button } from "../../../../shared/components/Button/Button";
import { faqEntries } from "../../content/faqContent";
import { useFaqAccordion } from "../../hooks/useFaqAccordion";
import { FaqItem } from "./FaqItem";
import "../../styles/FaqSection.css";

export const FaqSection = () => {
  const { openEntryId, toggleEntry } = useFaqAccordion("data");

  return (
    <section className="faq-section" id="faq">
      <div className="faq-section-inner">
        <div className="faq-section-intro">
          <h2 className="text-section-title">
            Questions we hear<span className="text-signal-stop">.</span>
          </h2>
          <Button variant="solid" className="faq-section-button">
            Book a demo
          </Button>
        </div>

        <div className="faq-section-list">
          {faqEntries.map((entry) => (
            <FaqItem key={entry.id} entry={entry} isOpen={entry.id === openEntryId} onToggle={() => toggleEntry(entry.id)} />
          ))}
        </div>
      </div>
    </section>
  );
};
