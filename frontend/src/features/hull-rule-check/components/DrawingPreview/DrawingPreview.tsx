import { Card } from "../../../../shared/components/Card/Card";
import { Tag } from "../../../../shared/components/Tag/Tag";
import type { DrawingPreviewProps } from "../../interfaces/hullRuleCheck";
import "../../styles/DrawingPreview.css";

const frameLines = [80, 120, 160, 200, 240, 280, 320];

export const DrawingPreview = ({ documentName, findings, selectedFindingId, onSelectFinding }: DrawingPreviewProps) => (
  <Card eyebrow="Drawing" title="Midship section" iconName="drawing" iconTone="trigger" action={<Tag label="Rev C" />}>
    <svg className="drawing-preview" viewBox="0 0 400 260" role="img" aria-label={`Preview of ${documentName} with finding markers`}>
      <rect className="drawing-preview-sheet" x="1" y="1" width="398" height="258" rx="8" />
      {frameLines.map((frameX) => (
        <line key={frameX} className="drawing-preview-grid" x1={frameX} y1="20" x2={frameX} y2="240" />
      ))}
      <path className="drawing-preview-hull" d="M60 60 H340 V170 Q340 214 296 222 H104 Q60 214 60 170 Z" />
      <line className="drawing-preview-member" x1="60" y1="60" x2="340" y2="60" />
      <line className="drawing-preview-member" x1="200" y1="60" x2="200" y2="222" />
      <line className="drawing-preview-member" x1="60" y1="110" x2="200" y2="110" />
      <line className="drawing-preview-member" x1="200" y1="150" x2="340" y2="150" />
      <path className="drawing-preview-keel" d="M180 222 H220 V232 H180 Z" />
      <text className="drawing-preview-label" x="64" y="52">
        Main deck
      </text>
      <text className="drawing-preview-label" x="64" y="250">
        Centre line · scale 1:25
      </text>
      {findings.map((finding) => {
        const isSelected = finding.id === selectedFindingId;
        const markerClassNames = ["drawing-preview-marker", finding.isPassing ? "drawing-preview-marker-passing" : "drawing-preview-marker-failing", isSelected ? "drawing-preview-marker-selected" : ""]
          .filter(Boolean)
          .join(" ");
        return (
          <g key={finding.id} className={markerClassNames} role="button" tabIndex={0} aria-label={`Finding ${finding.number}: ${finding.itemChecked}`} onClick={() => onSelectFinding(finding.id)}>
            <circle className="drawing-preview-marker-ring" cx={finding.drawingPoint.x} cy={finding.drawingPoint.y} r="15" />
            <circle className="drawing-preview-marker-dot" cx={finding.drawingPoint.x} cy={finding.drawingPoint.y} r="10" />
            <text className="drawing-preview-marker-number" x={finding.drawingPoint.x} y={finding.drawingPoint.y + 4}>
              {finding.number}
            </text>
          </g>
        );
      })}
    </svg>
  </Card>
);
