export const UserTypes = {
  standard: "Standard",
  premium: "Premium",
  gold: "Gold",
  free: "Free",
};

export type UserTypesKeys = keyof typeof UserTypes;
export type UserTypesNames = (typeof UserTypes)[UserTypesKeys];

export type User = {
  userType: UserTypesKeys;
  userName: UserTypesNames;
  discount: number;
};
