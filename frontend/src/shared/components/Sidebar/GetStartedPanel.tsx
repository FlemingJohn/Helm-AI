import type { GetStartedPanelProps } from "../../interfaces/appShell";
import { StudioIcon } from "../Icons/StudioIcon";
import "../../styles/GetStartedPanel.css";

export const GetStartedPanel = ({ steps }: GetStartedPanelProps) => {
  const completedCount = steps.filter((step) => step.isDone).length;

  return (
    <div className="get-started-panel">
      <div className="get-started-panel-header">
        <StudioIcon name="lightbulb" />
        <p className="get-started-panel-title">Get started</p>
        <span className="get-started-panel-count">
          {completedCount} of {steps.length}
        </span>
      </div>
      <ul className="get-started-panel-steps">
        {steps.map((step) => (
          <li key={step.id} className={step.isDone ? "get-started-step get-started-step-done" : "get-started-step"}>
            <span className="get-started-step-marker">{step.isDone ? <StudioIcon name="check" size={12} /> : null}</span>
            <div>
              <p className="get-started-step-title">{step.title}</p>
              <p className="get-started-step-description">{step.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
