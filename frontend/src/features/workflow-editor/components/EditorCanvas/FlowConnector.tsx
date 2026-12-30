import type { FlowConnectorProps } from "../../interfaces/workflowEditor";

export const FlowConnector = ({ label }: FlowConnectorProps) => (
  <span className="flow-connector" aria-hidden="true">
    <span className="flow-connector-port" />
    <span className="flow-connector-line" />
    {label ? <span className="flow-connector-label">{label}</span> : null}
    <span className="flow-connector-port" />
  </span>
);
