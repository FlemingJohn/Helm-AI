import { ToggleSwitch } from "../../../../shared/components/ToggleSwitch/ToggleSwitch";
import type { KnowledgeSwitchProps } from "../../interfaces/knowledge";
import "../../styles/KnowledgeSwitch.css";

export const KnowledgeSwitch = ({ isOn, onToggle }: KnowledgeSwitchProps) => (
  <section className="knowledge-switch">
    <div>
      <h2 className="knowledge-switch-title">Read before answering</h2>
      <p className="knowledge-switch-description">Agents read these documents before they quote, score a tender or check a drawing. Applies to every project.</p>
    </div>
    <ToggleSwitch label="Read before answering" isOn={isOn} onToggle={onToggle} />
  </section>
);
