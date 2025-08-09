import { type UserTypesKeys } from "../userTypes/userTypes";

export const ItemTypes = {
  car: "Car",
  toy: "Toy",
  food: "Food",
};

export type ItemTypesKeys = keyof typeof ItemTypes;
export type ItemTypesNames = (typeof ItemTypes)[ItemTypesKeys];

export type DiscountForUser = Record<UserTypesKeys, number>;

export type Item = {
  itemType: ItemTypesNames;
  discountForUser: DiscountForUser;
};
