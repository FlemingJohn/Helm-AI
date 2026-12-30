import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { TemplateCardProps } from "../../interfaces/templates";

export const TemplateCard = ({ template, iconName }: TemplateCardProps) => (
  <article className="template-card">
    <span className="template-card-arrow">
      <StudioIcon name="arrow-right" size={14} />
    </span>
    <span className="template-card-icon">
      <StudioIcon name={iconName} size={16} />
    </span>
    <h3 className="template-card-title">{template.title}</h3>
    <p className="template-card-description">{template.description}</p>
    <span className="template-card-tools">
      {template.toolIconNames.map((toolIconName) => (
        <span key={toolIconName} className="template-card-tool">
          <StudioIcon name={toolIconName} size={13} />
        </span>
      ))}
    </span>
  </article>
);
