import { DataTable } from "../../../../shared/components/DataTable/DataTable";
import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { formatDate } from "../../../../shared/formatters/formatDate";
import type { DataTableColumn } from "../../../../shared/interfaces/dataTable";
import type { KnowledgeDocument, KnowledgeKind } from "../../../../shared/types/knowledge";
import type { KnowledgeTableProps } from "../../interfaces/knowledge";
import "../../styles/KnowledgeTable.css";

const kindLabels: Record<KnowledgeKind, string> = {
  rule_book: "Rule book",
  rate_card: "Rate sheet",
  past_quote: "Past quote",
  drawing_standard: "Standard",
};

const documentColumns: DataTableColumn<KnowledgeDocument>[] = [
  {
    id: "document",
    header: "Document",
    renderCell: (document) => (
      <span className="knowledge-table-title">
        <StudioIcon name={document.kind === "rate_card" ? "sheet" : "book"} />
        {document.title}
      </span>
    ),
  },
  { id: "kind", header: "Kind", cellKind: "muted", renderCell: (document) => kindLabels[document.kind] },
  { id: "used-by", header: "Used by", cellKind: "muted", renderCell: (document) => document.usedBy.join(", ") },
  { id: "pages", header: "Pages", cellKind: "number", renderCell: (document) => document.pageCount },
  { id: "added", header: "Added", cellKind: "muted", renderCell: (document) => formatDate(document.addedOn) },
  {
    id: "status",
    header: "Status",
    renderCell: (document) => <StatusBadge label={document.isIndexed ? "Ready" : "Reading"} tone={document.isIndexed ? "positive" : "signal"} />,
  },
];

export const KnowledgeTable = ({ documents }: KnowledgeTableProps) => (
  <DataTable label="Knowledge documents" columns={documentColumns} rows={documents} getRowId={(document) => document.id} emptyMessage="No documents match" />
);
