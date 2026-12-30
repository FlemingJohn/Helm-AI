import { Tag } from "../../../../shared/components/Tag/Tag";
import { countDaysUntil } from "../../../../shared/formatters/formatDate";
import type { DeadlineTagProps } from "../../interfaces/tenderScout";

export const DeadlineTag = ({ closesOn, today }: DeadlineTagProps) => {
  const daysLeft = countDaysUntil(closesOn, today);
  const closesOnLabel = new Date(closesOn).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

  if (daysLeft <= 7) {
    return <Tag label={`${closesOnLabel}, in ${daysLeft} days`} iconName="clock" tone="negative" />;
  }
  if (daysLeft <= 14) {
    return <Tag label={`${closesOnLabel}, in ${daysLeft} days`} iconName="clock" tone="warning" />;
  }
  return <Tag label={`${closesOnLabel}, in ${daysLeft} days`} iconName="clock" />;
};
