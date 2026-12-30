import { DataTable } from "../../../../shared/components/DataTable/DataTable";
import { ProgressBar } from "../../../../shared/components/ProgressBar/ProgressBar";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import { formatShare } from "../../../../shared/formatters/formatShare";
import { usageQuotas } from "../../../../shared/mock-data/usageQuotas";
import type { DataTableColumn } from "../../../../shared/interfaces/dataTable";
import type { UsageQuota } from "../../../../shared/types/usage";
import "../../styles/UsageSection.css";

const usageColumns: DataTableColumn<UsageQuota>[] = [
  { id: "name", header: "Name", renderCell: (quota) => quota.name },
  { id: "quota", header: "Quota", cellKind: "number", renderCell: (quota) => quota.quota.toLocaleString("en-IN") },
  {
    id: "usage",
    header: "Usage",
    cellKind: "muted",
    renderCell: (quota) => (
      <span className="usage-section-usage">
        <ProgressBar label={`${quota.name} used`} value={quota.used} max={quota.quota} width="medium" />
        {formatShare(quota.used, quota.quota)}
      </span>
    ),
  },
  { id: "left", header: "Left", cellKind: "number", renderCell: (quota) => (quota.quota - quota.used).toLocaleString("en-IN") },
];

export const UsageSection = () => (
  <section>
    <SectionHeading title="Usage" description="What this workspace has used in the pilot so far. Resets on the 1st of each month." size="large" />
    <DataTable isPaginated={false} label="Usage in this plan" columns={usageColumns} rows={usageQuotas} getRowId={(quota) => quota.id} />
  </section>
);
