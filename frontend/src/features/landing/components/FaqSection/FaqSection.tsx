import { Reveal } from "../../../../shared/components/Reveal/Reveal";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { faqEntries } from "../../content/faqContent";
import { useFaqAccordion } from "../../hooks/useFaqAccordion";
import { FaqItem } from "./FaqItem";
import "../../styles/FaqSection.css";

export const FaqSection = () => {
  const { openEntryId, toggleEntry } = useFaqAccordion("what");

  return (
    <section className="faq-section" id="faq" data-header-theme="light">
      <div className="faq-section-inner">
        <Reveal className="faq-section-intro">
          <p className="text-eyebrow faq-section-eyebrow">FAQ</p>
          <h2 className="text-section-title">Questions about Helm</h2>
          <p className="faq-section-subtitle">Talk to an engineer on our team.</p>
          <a className="faq-section-button" href="#closing">
            Book a demo
            <StudioIcon name="arrow-right" size={14} />
          </a>
        </Reveal>

        <div className="faq-section-list">
          {faqEntries.map((entry) => (
            <FaqItem key={entry.id} entry={entry} isOpen={entry.id === openEntryId} onToggle={() => toggleEntry(entry.id)} />
          ))}
        </div>
      </div>
    </section>
  );
};
