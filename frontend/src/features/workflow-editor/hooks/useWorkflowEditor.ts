import { useState } from "react";
import { enquiryToQuoteGraph } from "../../../shared/mock-data/workflowGraph";
import { useToggle } from "../../../shared/hooks/useToggle";
import type { CanvasTool, ZoomLevel } from "../interfaces/workflowEditor";

const zoomLevels: ZoomLevel[] = [50, 75, 100];

export const useWorkflowEditor = () => {
  const [selectedNodeId, setSelectedNodeId] = useState("");
  const [zoomIndex, setZoomIndex] = useState(1);
  const [canvasTool, setCanvasTool] = useState<CanvasTool>("select");
  const addNodeMenu = useToggle(false);

  const graph = enquiryToQuoteGraph;
  const selectedNode = graph.nodes.find((node) => node.id === selectedNodeId);
  const zoomLevel = zoomLevels[zoomIndex] ?? 75;

  const zoomIn = () => {
    setZoomIndex((currentIndex) => Math.min(currentIndex + 1, zoomLevels.length - 1));
  };

  const zoomOut = () => {
    setZoomIndex((currentIndex) => Math.max(currentIndex - 1, 0));
  };

  const closeNodePanel = () => {
    setSelectedNodeId("");
  };

  return {
    graph,
    selectedNode,
    selectedNodeId,
    zoomLevel,
    canvasTool,
    addNodeMenu,
    setSelectedNodeId,
    setCanvasTool,
    zoomIn,
    zoomOut,
    closeNodePanel,
  };
};
