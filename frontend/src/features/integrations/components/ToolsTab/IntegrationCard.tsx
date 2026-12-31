import { Button } from "../../../../shared/components/Button/Button";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { MetaLine } from "../../../../shared/components/MetaLine/MetaLine";
import type { IntegrationCardProps } from "../../interfaces/integrations";

export const IntegrationCard = ({ integration, group, onConnect, onManage }: IntegrationCardProps) => (
  <article className={integration.isInstalled ? "integration-card integration-card-connected" : "integration-card"}>
    <header className="integration-card-header">
      <span className="integration-card-title-row">
        <StudioIcon name={integration.iconName} size={18} />
        <h3 className="integration-card-name">{integration.name}</h3>
      </span>
      <MetaLine iconName={group ? group.iconName : "plug"}>{integration.groupName}</MetaLine>
      <p className="integration-card-description">{integration.description}</p>
    </header>
    <dl className="integration-card-facts">
      <div>
        <dt>
          <StudioIcon name="agent" size={12} />
          Used by
        </dt>
        <dd>{integration.usedBy.join(", ")}</dd>
      </div>
      <div>
        <dt>
          <StudioIcon name="shield" size={12} />
          Can
        </dt>
        <dd>{integration.access.join(", ")}</dd>
      </div>
    </dl>
    <footer className="integration-card-footer">
      {integration.isInstalled ? (
        <>
          <span className="integration-card-status">
            <StudioIcon name="check" size={14} />
            Connected
            <span className="integration-card-sync">{integration.lastSyncLabel}</span>
          </span>
          <Button variant="ghost" onClick={onManage}>
            Manage
          </Button>
        </>
      ) : (
        <>
          <span className="integration-card-status integration-card-status-off">
            <StudioIcon name="plug" size={14} />
            Not connected
          </span>
          <Button variant="glass" onClick={onConnect}>
            <StudioIcon name="plug" />
            Connect
          </Button>
        </>
      )}
    </footer>
  </article>
);
