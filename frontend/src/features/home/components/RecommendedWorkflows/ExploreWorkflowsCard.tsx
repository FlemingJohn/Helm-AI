import { Link } from "react-router-dom";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";

export const ExploreWorkflowsCard = () => (
  <Link to="/studio/workflows" className="recommended-card">
    <span className="recommended-card-top">
      <span className="recommended-card-icon">
        <StudioIcon name="globe" />
      </span>
    </span>
    <span className="recommended-card-title">Explore all workflows</span>
    <span className="recommended-card-description">Browse every template for quoting, tenders and rule checks.</span>
    <span className="recommended-card-meta recommended-card-meta-link">
      Workflow library
      <StudioIcon name="arrow-right" />
    </span>
  </Link>
);
