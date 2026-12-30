import { Link } from "react-router-dom";
import { Card } from "../../../../shared/components/Card/Card";
import type { RecentRunsSectionProps } from "../../interfaces/dashboard";
import { RunRow } from "./RunRow";
import "../../styles/RecentRunsSection.css";

export const RecentRunsSection = ({ runs }: RecentRunsSectionProps) => (
  <Card
    eyebrow="Workflow runs"
    title="Recent runs"
    action={
      <Link to="/studio/runs" className="recent-runs-link">
        View all
      </Link>
    }
  >
    <ul className="recent-runs">
      {runs.map((run) => (
        <RunRow key={run.id} run={run} />
      ))}
    </ul>
  </Card>
);
