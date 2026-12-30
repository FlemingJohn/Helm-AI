import { useState } from "react";
import { useAutoAdvance } from "../../../shared/hooks/useAutoAdvance";
import { runLifecycleSteps } from "../content/runDiagramContent";

export const useRunHighlight = () => {
  const { activeIndex } = useAutoAdvance(runLifecycleSteps.length, 2600);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const autoNodeId = runLifecycleSteps[activeIndex]?.linkedNodeId ?? null;
  const focusedNodeId = hoveredNodeId ?? autoNodeId;

  const focusNode = (nodeId: string) => {
    setHoveredNodeId(nodeId);
  };

  const clearFocus = () => {
    setHoveredNodeId(null);
  };

  return { focusedNodeId, focusNode, clearFocus };
};
