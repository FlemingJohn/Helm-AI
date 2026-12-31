import { Link } from "react-router-dom";
import { CardGrid } from "../../../../shared/components/CardGrid/CardGrid";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import type { WaitingSectionProps } from "../../interfaces/home";
import { WaitingCard } from "./WaitingCard";
import "../../styles/WaitingSection.css";

const shownItemCount = 3;

export const WaitingSection = ({ items }: WaitingSectionProps) => {
  const shownItems = items.slice(0, shownItemCount);
  const hasMore = items.length > shownItemCount;
  const seeAllLink = (
    <Link to="/studio/runs?view=approvals" className="waiting-section-see-all">
      See all {items.length} in Approvals
      <StudioIcon name="arrow-right" size={12} />
    </Link>
  );

  return (
    <section className="waiting-section">
      <SectionHeading title="Waiting on you" iconName="clock" iconTone="condition" action={hasMore ? seeAllLink : undefined} />
      <CardGrid layout="three-columns">
        {shownItems.map((item) => (
          <WaitingCard key={item.id} item={item} />
        ))}
      </CardGrid>
    </section>
  );
};
