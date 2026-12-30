import { CardGrid } from "../../../../shared/components/CardGrid/CardGrid";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import type { WaitingSectionProps } from "../../interfaces/home";
import { WaitingCard } from "./WaitingCard";
import "../../styles/WaitingSection.css";

export const WaitingSection = ({ items }: WaitingSectionProps) => (
  <section className="waiting-section">
    <SectionHeading title="Waiting on you" iconName="clock" iconTone="condition" />
    <CardGrid layout="three-columns">
      {items.map((item) => (
        <WaitingCard key={item.id} item={item} />
      ))}
    </CardGrid>
  </section>
);
