import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { CanvasControlsProps } from "../../interfaces/workflowEditor";
import "../../styles/CanvasControls.css";

export const CanvasControls = ({ zoomLevel, canvasTool, onZoomIn, onZoomOut, onSelectTool }: CanvasControlsProps) => (
  <div className="canvas-controls">
    <div className="canvas-controls-group">
      <button type="button" className="canvas-controls-button" aria-label="Undo" disabled>
        <StudioIcon name="undo" />
      </button>
      <button type="button" className="canvas-controls-button" aria-label="Redo" disabled>
        <StudioIcon name="redo" />
      </button>
    </div>
    <div className="canvas-controls-group" role="radiogroup" aria-label="Canvas tool">
      <button
        type="button"
        role="radio"
        aria-checked={canvasTool === "select"}
        className={canvasTool === "select" ? "canvas-controls-button canvas-controls-button-active" : "canvas-controls-button"}
        aria-label="Select"
        onClick={() => onSelectTool("select")}
      >
        <StudioIcon name="cursor" />
      </button>
      <button
        type="button"
        role="radio"
        aria-checked={canvasTool === "pan"}
        className={canvasTool === "pan" ? "canvas-controls-button canvas-controls-button-active" : "canvas-controls-button"}
        aria-label="Pan"
        onClick={() => onSelectTool("pan")}
      >
        <StudioIcon name="hand" />
      </button>
    </div>
    <div className="canvas-controls-group">
      <button type="button" className="canvas-controls-button" aria-label="Zoom out" onClick={onZoomOut}>
        <StudioIcon name="minus" />
      </button>
      <span className="canvas-controls-zoom">{zoomLevel}%</span>
      <button type="button" className="canvas-controls-button" aria-label="Zoom in" onClick={onZoomIn}>
        <StudioIcon name="plus" />
      </button>
      <button type="button" className="canvas-controls-button" aria-label="Fit to screen">
        <StudioIcon name="maximize" />
      </button>
    </div>
  </div>
);
