import { DataTable } from "../../../../shared/components/DataTable/DataTable";
import { IconTile } from "../../../../shared/components/IconTile/IconTile";
import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { Tag } from "../../../../shared/components/Tag/Tag";
import { formatDate } from "../../../../shared/formatters/formatDate";
import type { DataTableColumn } from "../../../../shared/interfaces/dataTable";
import type { StudioIconName } from "../../../../shared/interfaces/icon";
import type { IconTileTone } from "../../../../shared/interfaces/iconTile";
import type { KnowledgeDocument, KnowledgeKind } from "../../../../shared/types/knowledge";
import type { KnowledgeTableProps } from "../../interfaces/knowledge";
import "../../styles/KnowledgeTable.css";

const kindLabels: Record<KnowledgeKind, string> = {
  rule_book: "Rule book",
  rate_card: "Rate sheet",
  past_quote: "Past quote",
  drawing_standard: "Standard",
};

const kindIcons: Record<KnowledgeKind, StudioIconName> = {
  rule_book: "book",
  rate_card: "sheet",
  past_quote: "quotation",
  drawing_standard: "ruler",
};

const kindTones: Record<KnowledgeKind, IconTileTone> = {
  rule_book: "agent",
  rate_card: "positive",
  past_quote: "approval",
  drawing_standard: "trigger",
};

const documentColumns: DataTableColumn<KnowledgeDocument>[] = [
  {
    id: "document",
    header: "Document",
    sortValue: (document) => document.title,
    renderCell: (document) => (
      <span className="knowledge-table-title">
        <IconTile iconName={kindIcons[document.kind]} tone={kindTones[document.kind]} size="small" isTinted />
        {document.title}
      </span>
    ),
  },
  { id: "kind", header: "Kind", sortValue: (document) => document.kind, renderCell: (document) => <Tag label={kindLabels[document.kind]} tone="filled" /> },
  {
    id: "used-by",
    header: "Used by",
    renderCell: (document) => (
      <span className="knowledge-table-used-by">
        {document.usedBy.map((agentName) => (
          <Tag key={agentName} label={agentName} iconName="agent" />
        ))}
      </span>
    ),
  },
  { id: "pages", header: "Pages", cellKind: "number", sortValue: (document) => document.pageCount, renderCell: (document) => document.pageCount },
  { id: "added", header: "Added", cellKind: "muted", sortValue: (document) => document.addedOn, renderCell: (document) => formatDate(document.addedOn) },
  {
    id: "status",
    header: "Status",
    renderCell: (document) => <StatusBadge label={document.isIndexed ? "Ready" : "Reading"} tone={document.isIndexed ? "positive" : "signal"} />,
  },
];

export const KnowledgeTable = ({ documents, isLoading }: KnowledgeTableProps) => (
  <DataTable
    label="Knowledge documents"
    columns={documentColumns}
    rows={documents}
    getRowId={(document) => document.id}
    getRowTone={(document) => (document.isIndexed ? "positive" : "signal")}
    isLoading={isLoading}
    initialPageSize={5}
    emptyMessage="No documents match. Try another kind or clear the search."
  />
);
