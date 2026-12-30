import { Card } from "../../../../shared/components/Card/Card";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { formatDate } from "../../../../shared/formatters/formatDate";
import type { EnquirySourceProps } from "../../interfaces/quotation";
import "../../styles/EnquirySource.css";

export const EnquirySource = ({ enquiry, workItemCount }: EnquirySourceProps) => (
  <Card eyebrow="Enquiry" title={enquiry.subject}>
    <p className="enquiry-source-meta">
      <StudioIcon name="mail" size={14} />
      {enquiry.senderName} · {formatDate(enquiry.receivedOn)}
    </p>
    <p className="enquiry-source-excerpt">{enquiry.excerpt}</p>
    <div className="enquiry-source-footer">
      <div className="enquiry-source-attachments">
        {enquiry.attachmentNames.map((attachmentName) => (
          <span key={attachmentName} className="enquiry-source-attachment">
            <StudioIcon name="paperclip" size={12} />
            {attachmentName}
          </span>
        ))}
      </div>
      <span className="enquiry-source-result">
        <StudioIcon name="check" size={14} />
        {workItemCount} work items pulled out
      </span>
    </div>
  </Card>
);
