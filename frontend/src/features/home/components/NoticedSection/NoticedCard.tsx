import { useNavigate } from "react-router-dom";
import { Button } from "../../../../shared/components/Button/Button";
import { TileCard } from "../../../../shared/components/TileCard/TileCard";
import type { NoticedCardProps } from "../../interfaces/home";

export const NoticedCard = ({ item, onDismiss }: NoticedCardProps) => {
  const navigate = useNavigate();

  return (
    <TileCard
      iconName={item.iconName}
      title={item.title}
      description={item.note}
      footerStart={
        <Button variant="solid" onClick={() => navigate(item.path)}>
          {item.actionLabel}
        </Button>
      }
      footerEnd={
        <button type="button" className="noticed-card-later" onClick={() => onDismiss(item.id)}>
          Not now
        </button>
      }
    />
  );
};
