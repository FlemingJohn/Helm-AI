import { account } from "../mock-data/account";

export const useCurrentUser = () => {
  const nameParts = account.name.split(" ");
  const firstName = nameParts[0] ?? account.name;

  return { name: account.name, firstName, initials: account.initials };
};
