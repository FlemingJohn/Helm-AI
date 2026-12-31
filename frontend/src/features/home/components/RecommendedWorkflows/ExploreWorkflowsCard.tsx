import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { MetaLine } from "../../../../shared/components/MetaLine/MetaLine";
import { TileCard } from "../../../../shared/components/TileCard/TileCard";

export const ExploreWorkflowsCard = () => (
  <TileCard
    to="/studio/workflows"
    iconName="globe"
    title="Explore all workflows"
    description="Browse every template for quoting, tenders and rule checks."
    footerStart={<MetaLine iconName="grid">Workflow library</MetaLine>}
    footerEnd={<StudioIcon name="arrow-right" />}
  />
);
