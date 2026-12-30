const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export const formatDate = (isoDate: string): string => dateFormatter.format(new Date(isoDate));

export const countDaysUntil = (isoDate: string, today: Date): number => {
  const millisecondsInDay = 24 * 60 * 60 * 1000;
  const difference = new Date(isoDate).getTime() - today.getTime();
  return Math.ceil(difference / millisecondsInDay);
};
