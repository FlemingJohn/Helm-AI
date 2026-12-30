import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { AddNodeMenu } from "./components/AddNodeMenu/AddNodeMenu";
import { CanvasControls } from "./components/CanvasControls/CanvasControls";
import { EditorCanvas } from "./components/EditorCanvas/EditorCanvas";
import { EditorHeader } from "./components/EditorHeader/EditorHeader";
import { NodePanel } from "./components/NodePanel/NodePanel";
import { useWorkflowEditor } from "./hooks/useWorkflowEditor";
import "./styles/WorkflowEditorPage.css";

export const WorkflowEditorPage = () => {
  const {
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
  } = useWorkflowEditor();

  return (
    <PageFrame bodyClassName="workflow-editor-body">
      <EditorHeader workflowName={graph.name} hasUnsavedChanges />
      <div className="workflow-editor-stage">
        <EditorCanvas
          nodes={graph.nodes}
          connections={graph.connections}
          retryNote={graph.retryNote}
          selectedNodeId={selectedNodeId}
          zoomLevel={zoomLevel}
          canvasTool={canvasTool}
          onSelectNode={setSelectedNodeId}
          onOpenAddNode={addNodeMenu.toggle}
        />
        <AddNodeMenu isOpen={addNodeMenu.isOn} onClose={addNodeMenu.turnOff} />
        {selectedNode ? <NodePanel node={selectedNode} onClose={closeNodePanel} /> : null}
        <CanvasControls zoomLevel={zoomLevel} canvasTool={canvasTool} onZoomIn={zoomIn} onZoomOut={zoomOut} onSelectTool={setCanvasTool} />
      </div>
    </PageFrame>
  );
};
