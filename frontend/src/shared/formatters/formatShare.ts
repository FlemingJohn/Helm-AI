export const formatShare = (used: number, quota: number): string => {
  const share = quota === 0 ? 0 : (used / quota) * 100;
  return `${share.toFixed(1)}% used`;
};
