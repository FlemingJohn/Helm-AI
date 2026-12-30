import { formatShare } from "../../../../shared/formatters/formatShare";
import { usageQuotas } from "../../../../shared/mock-data/usageQuotas";
import { SettingsSectionHeading } from "../SettingsSectionHeading";
import "../../styles/UsageSection.css";

export const UsageSection = () => (
  <section>
    <SettingsSectionHeading title="Usage" description="What this workspace has used in the pilot so far. Resets on the 1st of each month." />
    <table className="usage-section-table" aria-label="Usage in this plan">
      <thead>
        <tr>
          <th>Name</th>
          <th>Quota</th>
          <th>Usage</th>
          <th>Left</th>
        </tr>
      </thead>
      <tbody>
        {usageQuotas.map((quota) => (
          <tr key={quota.id}>
            <td>{quota.name}</td>
            <td className="usage-section-number">{quota.quota.toLocaleString("en-IN")}</td>
            <td>
              <span className="usage-section-usage">
                <progress className="usage-section-bar" value={quota.used} max={quota.quota} />
                {formatShare(quota.used, quota.quota)}
              </span>
            </td>
            <td className="usage-section-number">{(quota.quota - quota.used).toLocaleString("en-IN")}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </section>
);
