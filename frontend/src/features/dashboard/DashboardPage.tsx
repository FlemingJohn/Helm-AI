import { PageHeading } from "../../shared/components/PageHeading/PageHeading";
import { ApprovalQueueSection } from "./components/ApprovalQueueSection/ApprovalQueueSection";
import { RecentRunsSection } from "./components/RecentRunsSection/RecentRunsSection";
import { SummarySection } from "./components/SummarySection/SummarySection";
import { useDashboard } from "./hooks/useDashboard";
import "./styles/DashboardPage.css";

export const DashboardPage = () => {
  const { stats, waitingApprovals, recentRuns } = useDashboard();

  return (
    <div className="dashboard-page">
      <PageHeading
        eyebrow="Dashboard"
        title="Good morning, estimation team"
        description="What your agents prepared overnight and what waits for a person to approve."
      />
      <SummarySection stats={stats} />
      <div className="dashboard-page-columns">
        <ApprovalQueueSection approvalItems={waitingApprovals} />
        <RecentRunsSection runs={recentRuns} />
      </div>
    </div>
  );
};
