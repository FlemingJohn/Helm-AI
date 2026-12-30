import { useNavigate } from "react-router-dom";
import { DataTable } from "../../../../shared/components/DataTable/DataTable";
import { IconTile } from "../../../../shared/components/IconTile/IconTile";
import type { DataTableColumn } from "../../../../shared/interfaces/dataTable";
import type { ProjectWorkItem, ProjectWorkTableProps } from "../../interfaces/projects";
import "../../styles/ProjectWorkTable.css";

const workColumns: DataTableColumn<ProjectWorkItem>[] = [
  {
    id: "title",
    header: "Item",
    cellKind: "wrap",
    sortValue: (item) => item.title,
    renderCell: (item) => (
      <span className="project-work-item">
        <IconTile iconName={item.iconName} size="small" />
        <span>{item.title}</span>
      </span>
    ),
  },
  { id: "detail", header: "Detail", cellKind: "muted", renderCell: (item) => item.detail },
  { id: "status", header: "Status", renderCell: (item) => item.status },
];

export const ProjectWorkTable = ({ label, items }: ProjectWorkTableProps) => {
  const navigate = useNavigate();

  return (
    <DataTable label={label} columns={workColumns} rows={items} getRowId={(item) => item.id} onRowClick={(item) => navigate(item.to)} isPaginated={false} />
  );
};
