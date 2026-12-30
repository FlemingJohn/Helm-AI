import { EmptyState } from "../../../../shared/components/EmptyState/EmptyState";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import type { ToolsTabProps } from "../../interfaces/integrations";
import { IntegrationCard } from "./IntegrationCard";
import "../../styles/ToolsTab.css";

export const ToolsTab = ({ groups }: ToolsTabProps) => {
  if (groups.length === 0) {
    return <EmptyState iconName="plug" title="No tools match" description="Try another word or pick All." />;
  }

  return (
    <div className="tools-tab">
      <p className="tools-tab-note">Tools do fixed jobs the same way every time: read the inbox, pull a rate sheet, post a won quote.</p>
      {groups.map((group) => (
        <section key={group.name} className="tools-tab-group" aria-label={group.name}>
          <SectionHeading title={group.name} size="small" />
          <div className="tools-tab-grid">
            {group.integrations.map((integration) => (
              <IntegrationCard key={integration.id} integration={integration} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};
