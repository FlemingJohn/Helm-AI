const rupeeFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const compactRupeeFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  notation: "compact",
  maximumFractionDigits: 1,
});

export const formatRupees = (amountInRupees: number): string => rupeeFormatter.format(amountInRupees);

export const formatCompactRupees = (amountInRupees: number): string =>
  compactRupeeFormatter.format(amountInRupees);
