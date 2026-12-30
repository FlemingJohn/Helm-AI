export const formatCount = (count: number, singular: string, plural: string): string => {
  const word = count === 1 ? singular : plural;
  return `${count} ${word}`;
};
