import type { CardGridProps } from "../../interfaces/layout";
import "../../styles/CardGrid.css";

export const CardGrid = ({ layout, children }: CardGridProps) => <div className={`card-grid card-grid-${layout}`}>{children}</div>;
