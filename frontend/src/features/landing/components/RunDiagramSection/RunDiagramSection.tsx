import { Reveal } from "../../../../shared/components/Reveal/Reveal";
import { useAutoAdvance } from "../../../../shared/hooks/useAutoAdvance";
import { runDiagramNodes } from "../../content/runDiagramContent";
import { RunNodeCard } from "./RunNodeCard";
import "../../styles/RunDiagramSection.css";

export const RunDiagramSection = () => {
  const { activeIndex } = useAutoAdvance(runDiagramNodes.length, 2600);

  return (
    <section className="run-diagram-section" id="run-diagram">
      <Reveal className="run-diagram-heading">
        <p className="text-eyebrow">How every run works</p>
        <h2 className="text-section-title">
          Five steps, one approval gate<span className="text-signal-stop">.</span>
        </h2>
        <p className="run-diagram-subtext">
          Every quote, shortlist and rule check follows the same path, so you always know where a run is and who it waits on.
        </p>
      </Reveal>

      <Reveal delayStep={1}>
        <div className="run-diagram-track">
          {runDiagramNodes.map((node, index) => (
            <RunNodeCard key={node.id} node={node} isActive={index === activeIndex} />
          ))}
        </div>
      </Reveal>
    </section>
  );
};
