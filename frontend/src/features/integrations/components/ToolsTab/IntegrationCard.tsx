import { IconButton } from "../../../../shared/components/IconButton/IconButton";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { IntegrationCardProps } from "../../interfaces/integrations";

export const IntegrationCard = ({ integration }: IntegrationCardProps) => (
  <article className="integration-card">
    <div className="integration-card-text">
      <h3 className="integration-card-name">
        <StudioIcon name={integration.iconName} size={18} />
        {integration.name}
      </h3>
      <p className="integration-card-description">{integration.description}</p>
    </div>
    {integration.isInstalled ? (
      <span className="integration-card-connected">
        <StudioIcon name="check" size={14} />
        Connected
      </span>
    ) : (
      <IconButton iconName="plus" label={`Add ${integration.name}`} variant="outlined" />
    )}
  </article>
);
