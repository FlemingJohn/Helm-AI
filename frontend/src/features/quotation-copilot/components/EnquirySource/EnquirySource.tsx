import { Card } from "../../../../shared/components/Card/Card";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { Tag } from "../../../../shared/components/Tag/Tag";
import { formatDate } from "../../../../shared/formatters/formatDate";
import type { EnquirySourceProps } from "../../interfaces/quotation";
import "../../styles/EnquirySource.css";

export const EnquirySource = ({ enquiry, workItemCount }: EnquirySourceProps) => (
  <Card eyebrow="Enquiry" title={enquiry.subject} iconName="mail" iconTone="trigger" action={<Tag label={`${workItemCount} work items pulled out`} iconName="check" tone="positive" />}>
    <p className="enquiry-source-meta">
      <StudioIcon name="user" size={13} />
      {enquiry.senderName}
      <StudioIcon name="clock" size={13} />
      {formatDate(enquiry.receivedOn)}
    </p>
    <p className="enquiry-source-excerpt">{enquiry.excerpt}</p>
    <div className="enquiry-source-attachments">
      {enquiry.attachmentNames.map((attachmentName) => (
        <Tag key={attachmentName} label={attachmentName} iconName="paperclip" />
      ))}
    </div>
  </Card>
);
