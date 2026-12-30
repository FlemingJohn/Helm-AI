import { Fragment } from "react";
import { IconButton } from "../../../../shared/components/IconButton/IconButton";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { EditorCanvasProps } from "../../interfaces/workflowEditor";
import { FlowConnector } from "./FlowConnector";
import { FlowNodeCard } from "./FlowNodeCard";
import "../../styles/EditorCanvas.css";

export const EditorCanvas = ({
  nodes,
  connections,
  retryNote,
  selectedNodeId,
  zoomLevel,
  canvasTool,
  onSelectNode,
  onOpenAddNode,
}: EditorCanvasProps) => {
  const findIncomingLabel = (nodeId: string): string => {
    const incomingConnection = connections.find((connection) => connection.toNodeId === nodeId);
    return incomingConnection ? incomingConnection.label : "";
  };

  return (
    <div className={`editor-canvas editor-canvas-${canvasTool}`}>
      <div className={`editor-canvas-flow editor-canvas-zoom-${zoomLevel}`}>
        {nodes.map((node, nodeIndex) => (
          <Fragment key={node.id}>
            {nodeIndex > 0 ? <FlowConnector label={findIncomingLabel(node.id)} /> : null}
            <div className="editor-canvas-node-slot">
              <FlowNodeCard node={node} isSelected={node.id === selectedNodeId} onSelect={() => onSelectNode(node.id)} />
              {node.kind === "condition" ? (
                <span className="editor-canvas-retry">
                  <StudioIcon name="retry" size={12} />
                  {retryNote}
                </span>
              ) : null}
            </div>
          </Fragment>
        ))}
        <span className="editor-canvas-add">
          <IconButton iconName="plus" label="Add a step" variant="dashed" onClick={onOpenAddNode} />
        </span>
      </div>
    </div>
  );
};
