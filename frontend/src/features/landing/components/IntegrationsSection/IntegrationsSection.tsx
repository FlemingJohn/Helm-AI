import { Reveal } from "../../../../shared/components/Reveal/Reveal";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { TexturedBackdrop } from "../../../../shared/components/TexturedBackdrop/TexturedBackdrop";
import { integrationNodes, runtimeOptions } from "../../content/integrationsContent";
import { IntegrationGraph } from "./IntegrationGraph";
import "../../styles/IntegrationsSection.css";

export const IntegrationsSection = () => (
  <section className="integrations-section" id="integrations">
    <Reveal>
      <div className="integrations-band">
        <TexturedBackdrop tone="slate" />
        <div className="integrations-copy">
          <h2 className="integrations-title">Works with the files and tools you already use</h2>
          <p className="integrations-description">
            Reads your Excel rate sheets, enquiry emails and drawings as they are. Other tools connect through MCP.
          </p>
          <p className="integrations-runtime-label">Runs in</p>
          <div className="integrations-runtime">
            {runtimeOptions.map((option) => (
              <span key={option.label} className="integrations-runtime-chip">
                <StudioIcon name={option.iconName} size={13} />
                {option.label}
              </span>
            ))}
          </div>
        </div>
        <IntegrationGraph nodes={integrationNodes} />
      </div>
    </Reveal>
  </section>
);
