import { useMemo } from "react";
import { countDaysUntil } from "../../../shared/formatters/formatDate";
import type { Tender } from "../../../shared/types/tender";
import type { TenderStatsSummary } from "../interfaces/tenderScout";

const closingSoonDays = 10;

export const useTenderStats = (tenders: Tender[], today: Date): TenderStatsSummary =>
  useMemo(() => {
    const openTenders = tenders.filter((tender) => tender.status !== "dropped");
    const pipelineTenders = tenders.filter((tender) => tender.status === "shortlisted" || tender.status === "bidding");
    const totalFit = openTenders.reduce((total, tender) => total + tender.fitScore, 0);

    return {
      newCount: tenders.filter((tender) => tender.status === "new").length,
      closingSoonCount: openTenders.filter((tender) => countDaysUntil(tender.closesOn, today) <= closingSoonDays).length,
      pipelineValueInRupees: pipelineTenders.reduce((total, tender) => total + tender.estimatedValueInRupees, 0),
      averageFitScore: openTenders.length === 0 ? 0 : Math.round(totalFit / openTenders.length),
    };
  }, [tenders, today]);
