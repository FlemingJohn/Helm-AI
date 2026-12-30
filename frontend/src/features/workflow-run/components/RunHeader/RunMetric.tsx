import type { RunMetricProps } from "../../interfaces/runMetric";

export const RunMetric = ({ label, value }: RunMetricProps) => (
  <div className="run-metric">
    <p className="text-eyebrow">{label}</p>
    <p className="run-metric-value">{value}</p>
  </div>
);
