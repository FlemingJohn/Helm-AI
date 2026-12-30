import { EmptyState } from "../../../../shared/components/EmptyState/EmptyState";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import type { ToolsTabProps } from "../../interfaces/integrations";
import { IntegrationCard } from "./IntegrationCard";
import "../../styles/ToolsTab.css";

export const ToolsTab = ({ groups, onConnect }: ToolsTabProps) => {
  if (groups.length === 0) {
    return <EmptyState iconName="plug" title="No apps match" description="Try another word or pick All." />;
  }

  return (
    <div className="tools-tab">
      {groups.map((group) => (
        <section key={group.content.name} className="tools-tab-group" aria-label={group.content.name}>
          <SectionHeading title={group.content.name} description={group.content.description} iconName={group.content.iconName} />
          <div className="tools-tab-grid">
            {group.integrations.map((integration) => (
              <IntegrationCard key={integration.id} integration={integration} onConnect={() => onConnect(integration)} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};
