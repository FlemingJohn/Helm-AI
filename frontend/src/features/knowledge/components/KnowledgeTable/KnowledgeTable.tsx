import type { KnowledgeTableProps } from "../../interfaces/knowledge";
import { KnowledgeRow } from "./KnowledgeRow";
import "../../styles/KnowledgeTable.css";

export const KnowledgeTable = ({ documents }: KnowledgeTableProps) => (
  <div className="knowledge-table-frame">
    <table className="knowledge-table" aria-label="Knowledge documents">
      <thead>
        <tr>
          <th>Document</th>
          <th>Kind</th>
          <th>Used by</th>
          <th>Pages</th>
          <th>Added</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {documents.map((document) => (
          <KnowledgeRow key={document.id} document={document} />
        ))}
      </tbody>
    </table>
  </div>
);
