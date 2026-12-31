import { CardGrid } from "../../../../shared/components/CardGrid/CardGrid";
import { EmptyState } from "../../../../shared/components/EmptyState/EmptyState";
import { MetaLine } from "../../../../shared/components/MetaLine/MetaLine";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import { useNoticedItems } from "../../hooks/useNoticedItems";
import { NoticedCard } from "./NoticedCard";
import "../../styles/NoticedSection.css";

export const NoticedSection = () => {
  const { shownItems, dismissItem } = useNoticedItems();

  return (
    <section className="noticed-section">
      <SectionHeading title="Helm noticed" iconName="spark" iconTone="condition" action={<MetaLine iconName="info">Only what matters, each with one step</MetaLine>} />
      {shownItems.length > 0 ? (
        <CardGrid layout="three-columns">
          {shownItems.map((item) => (
            <NoticedCard key={item.id} item={item} onDismiss={dismissItem} />
          ))}
        </CardGrid>
      ) : (
        <EmptyState iconName="check" title="All clear" description="New things show up here" />
      )}
    </section>
  );
};
