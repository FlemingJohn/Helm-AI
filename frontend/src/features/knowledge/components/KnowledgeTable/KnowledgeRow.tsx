import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { formatDate } from "../../../../shared/formatters/formatDate";
import type { KnowledgeKind } from "../../../../shared/types/knowledge";
import type { KnowledgeRowProps } from "../../interfaces/knowledge";

const kindLabels: Record<KnowledgeKind, string> = {
  rule_book: "Rule book",
  rate_card: "Rate sheet",
  past_quote: "Past quote",
  drawing_standard: "Standard",
};

export const KnowledgeRow = ({ document }: KnowledgeRowProps) => (
  <tr className="knowledge-row">
    <td>
      <span className="knowledge-row-title">
        <StudioIcon name={document.kind === "rate_card" ? "sheet" : "book"} />
        {document.title}
      </span>
    </td>
    <td className="knowledge-row-muted">{kindLabels[document.kind]}</td>
    <td className="knowledge-row-muted">{document.usedBy.join(", ")}</td>
    <td className="knowledge-row-number">{document.pageCount}</td>
    <td className="knowledge-row-muted">{formatDate(document.addedOn)}</td>
    <td>
      <StatusBadge label={document.isIndexed ? "Ready" : "Reading"} tone={document.isIndexed ? "positive" : "signal"} />
    </td>
  </tr>
);
