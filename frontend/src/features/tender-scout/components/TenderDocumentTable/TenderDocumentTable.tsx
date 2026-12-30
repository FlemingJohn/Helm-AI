import { DataTable } from "../../../../shared/components/DataTable/DataTable";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { DataTableColumn } from "../../../../shared/interfaces/dataTable";
import type { TenderDocumentRow, TenderDocumentTableProps } from "../../interfaces/tenderScout";

const documentColumns: DataTableColumn<TenderDocumentRow>[] = [
  {
    id: "name",
    header: "Document",
    cellKind: "wrap",
    renderCell: (document) => (
      <span className="tender-document-name">
        <StudioIcon name="folder" size={14} />
        <span>{document.name}</span>
      </span>
    ),
  },
  {
    id: "state",
    header: "State",
    renderCell: (document) => (
      <span className={document.isReady ? "tender-document-state tender-document-ready" : "tender-document-state"}>
        <StudioIcon name={document.isReady ? "check" : "clock"} size={14} />
        {document.isReady ? "Ready" : "To prepare"}
      </span>
    ),
  },
];

export const TenderDocumentTable = ({ documents }: TenderDocumentTableProps) => (
  <DataTable label="Documents to prepare" columns={documentColumns} rows={documents} getRowId={(document) => document.name} isPaginated={false} />
);
