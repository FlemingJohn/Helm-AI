import { DataTable } from "../../../../shared/components/DataTable/DataTable";
import { IconButton } from "../../../../shared/components/IconButton/IconButton";
import { Modal } from "../../../../shared/components/Modal/Modal";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import { formatDate } from "../../../../shared/formatters/formatDate";
import type { DataTableColumn } from "../../../../shared/interfaces/dataTable";
import { quotationVersions } from "../../content/quotationVersions";
import type { QuotationVersion, VersionHistoryDialogProps } from "../../interfaces/quotation";
import "../../styles/VersionHistoryDialog.css";

const versionColumns: DataTableColumn<QuotationVersion>[] = [
  { id: "version", header: "Version", renderCell: (version) => version.label },
  { id: "change", header: "What changed", cellKind: "wrap", renderCell: (version) => version.change },
  { id: "saved", header: "Saved", cellKind: "muted", renderCell: (version) => `${formatDate(version.savedOn)} by ${version.savedBy}` },
];

export const VersionHistoryDialog = ({ quotationNumber, onClose }: VersionHistoryDialogProps) => (
  <Modal label="Version history" size="small" onClose={onClose}>
    <div className="version-history-dialog">
      <SectionHeading
        title="Version history"
        iconName="history"
        description={`Every change to ${quotationNumber} is kept so you can compare drafts.`}
        action={<IconButton iconName="close" label="Close version history" onClick={onClose} />}
      />
      <DataTable label="Quote versions" columns={versionColumns} rows={quotationVersions} getRowId={(version) => version.id} isPaginated={false} />
    </div>
  </Modal>
);
