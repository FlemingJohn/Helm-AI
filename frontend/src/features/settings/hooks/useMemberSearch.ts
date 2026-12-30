import { useMemo, useState } from "react";
import { members } from "../../../shared/mock-data/account";
import { usageQuotas } from "../../../shared/mock-data/usageQuotas";

export const useMemberSearch = () => {
  const [searchText, setSearchText] = useState("");
  const seatQuota = usageQuotas.find((quota) => quota.id === "quota-seats");

  const visibleMembers = useMemo(() => {
    const normalisedSearch = searchText.trim().toLowerCase();
    return members.filter((member) => `${member.name} ${member.email}`.toLowerCase().includes(normalisedSearch));
  }, [searchText]);

  return {
    searchText,
    setSearchText,
    visibleMembers,
    memberCount: members.length,
    seatCount: seatQuota ? seatQuota.quota : members.length,
  };
};
