import { Reveal } from "../../../../shared/components/Reveal/Reveal";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { runDiagramNodes, runLifecycleSteps } from "../../content/runDiagramContent";
import { useRunHighlight } from "../../hooks/useRunHighlight";
import { RunNodeCard } from "./RunNodeCard";
import "../../styles/RunDiagramSection.css";

const connectorPositions = [1, 2, 3, 4];

export const RunDiagramSection = () => {
  const { focusedNodeId, focusNode, clearFocus } = useRunHighlight();

  return (
    <section className="run-diagram-section" id="run-diagram">
      <div className="run-diagram-inner">
        <Reveal className="run-diagram-intro">
          <p className="text-eyebrow">How every run works</p>
          <h2 className="text-section-title">
            Every run follows
            <br />
            the same five steps
          </h2>
          <p className="run-diagram-subtitle">
            Each workflow names what starts it, who signs it off and where it ends. When a file or a rate is missing, Helm stops and asks.
          </p>
        </Reveal>

        <Reveal delayStep={1}>
          <div className="run-diagram-shell">
            <div className="run-diagram-grid">
              {runDiagramNodes.map((node, nodeIndex) => (
                <div key={node.id} className={`run-diagram-slot run-diagram-slot-${nodeIndex + 1}`}>
                  <RunNodeCard
                    node={node}
                    isActive={focusedNodeId === node.id}
                    onFocusNode={focusNode}
                    onBlurNode={clearFocus}
                  />
                </div>
              ))}

              {connectorPositions.map((position) => (
                <div key={position} className={`run-diagram-connector run-diagram-connector-${position}`}>
                  <span className="run-diagram-connector-line" />
                  {position === 4 ? <span className="run-diagram-branch">Yes</span> : null}
                </div>
              ))}

              <div className="run-diagram-retry-left" />
              <div className="run-diagram-retry-bridge">
                <span className="run-diagram-retry-pill">
                  <StudioIcon name="retry" size={12} />
                  Else: price again, up to 3 times
                </span>
              </div>
              <div className="run-diagram-retry-right" />
            </div>
          </div>
        </Reveal>

        <div className="run-steps-grid">
          {runLifecycleSteps.map((step) => {
            const isActive = focusedNodeId === step.linkedNodeId;
            return (
              <div
                key={step.numberLabel}
                className={isActive ? "run-step run-step-active" : "run-step"}
                onMouseEnter={() => focusNode(step.linkedNodeId)}
                onMouseLeave={clearFocus}
              >
                <span className="run-step-number">{step.numberLabel}</span>
                <h3 className="run-step-title">{step.title}</h3>
                <p className="run-step-description">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
