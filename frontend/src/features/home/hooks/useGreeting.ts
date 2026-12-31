import { useCurrentUser } from "../../../shared/hooks/useCurrentUser";

const findPartOfDay = (hour: number): string => {
  if (hour < 12) {
    return "Good morning";
  }
  if (hour < 17) {
    return "Good afternoon";
  }
  return "Good evening";
};

export const useGreeting = () => {
  const { firstName } = useCurrentUser();
  const partOfDay = findPartOfDay(new Date().getHours());

  return `${partOfDay}, ${firstName}`;
};
