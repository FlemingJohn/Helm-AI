import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { TileCard } from "../../../../shared/components/TileCard/TileCard";

export const ExploreWorkflowsCard = () => (
  <TileCard
    to="/studio/workflows"
    iconName="globe"
    title="Explore all workflows"
    description="Browse every template for quoting, tenders and rule checks."
    footerStart="Workflow library"
    footerEnd={<StudioIcon name="arrow-right" />}
  />
);
