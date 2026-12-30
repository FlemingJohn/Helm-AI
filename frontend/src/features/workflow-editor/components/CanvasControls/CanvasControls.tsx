import { IconButton } from "../../../../shared/components/IconButton/IconButton";
import type { CanvasControlsProps } from "../../interfaces/workflowEditor";
import "../../styles/CanvasControls.css";

export const CanvasControls = ({ zoomLevel, canvasTool, onZoomIn, onZoomOut, onSelectTool }: CanvasControlsProps) => (
  <div className="canvas-controls">
    <div className="canvas-controls-group">
      <IconButton iconName="undo" label="Undo" isDisabled />
      <IconButton iconName="redo" label="Redo" isDisabled />
    </div>
    <div className="canvas-controls-group" role="group" aria-label="Canvas tool">
      <IconButton iconName="cursor" label="Select" isActive={canvasTool === "select"} onClick={() => onSelectTool("select")} />
      <IconButton iconName="hand" label="Pan" isActive={canvasTool === "pan"} onClick={() => onSelectTool("pan")} />
    </div>
    <div className="canvas-controls-group">
      <IconButton iconName="minus" label="Zoom out" onClick={onZoomOut} />
      <span className="canvas-controls-zoom">{zoomLevel}%</span>
      <IconButton iconName="plus" label="Zoom in" onClick={onZoomIn} />
      <IconButton iconName="maximize" label="Fit to screen" />
    </div>
  </div>
);
