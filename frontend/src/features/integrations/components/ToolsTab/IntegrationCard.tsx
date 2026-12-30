import { Button } from "../../../../shared/components/Button/Button";
import { IconTile } from "../../../../shared/components/IconTile/IconTile";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { Tag } from "../../../../shared/components/Tag/Tag";
import type { IntegrationCardProps } from "../../interfaces/integrations";

export const IntegrationCard = ({ integration, onConnect }: IntegrationCardProps) => (
  <article className={integration.isInstalled ? "integration-card integration-card-connected" : "integration-card"}>
    <header className="integration-card-header">
      <IconTile iconName={integration.iconName} tone={integration.isInstalled ? "positive" : "neutral"} isTinted={integration.isInstalled} />
      <div className="integration-card-heading">
        <h3 className="integration-card-name">{integration.name}</h3>
        <p className="integration-card-description">{integration.description}</p>
      </div>
    </header>
    <dl className="integration-card-facts">
      <div>
        <dt>Used by</dt>
        <dd>
          {integration.usedBy.map((agentName) => (
            <Tag key={agentName} label={agentName} iconName="agent" />
          ))}
        </dd>
      </div>
      <div>
        <dt>Can</dt>
        <dd>
          {integration.access.map((accessLabel) => (
            <Tag key={accessLabel} label={accessLabel} tone="filled" />
          ))}
        </dd>
      </div>
    </dl>
    <footer className="integration-card-footer">
      {integration.isInstalled ? (
        <>
          <span className="integration-card-status">
            <StudioIcon name="check" size={14} />
            Connected · {integration.lastSyncLabel}
          </span>
          <Button variant="ghost">Manage</Button>
        </>
      ) : (
        <>
          <span className="integration-card-status integration-card-status-off">Not connected</span>
          <Button variant="glass" onClick={onConnect}>
            <StudioIcon name="plug" />
            Connect
          </Button>
        </>
      )}
    </footer>
  </article>
);
