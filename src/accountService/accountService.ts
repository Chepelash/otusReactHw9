import type { Item } from "../itemTypes/itemTypes";
import type { User } from "../userTypes/userTypes";

function isDiscountValid(discount: number): boolean {
  return discount >= 0 && discount <= 100;
}

export function countTotalDiscount(user: User, item: Item): number {
  if (!isDiscountValid(user.discount)) {
    throw new RangeError(
      `user discount is invalid: ${user.userName} - ${user.discount}`,
    );
  }
  if (!isDiscountValid(item.discountForUser[user.userType])) {
    throw new RangeError(
      `item discount for user is invalid: ${user.userName} - ${item.discountForUser[user.userType]}`,
    );
  }
  let totalDiscount = user.discount + item.discountForUser[user.userType];
  if (totalDiscount > 100) {
    totalDiscount = 100;
  }
  return totalDiscount;
}
