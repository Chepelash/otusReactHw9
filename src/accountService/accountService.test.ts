import { ItemTypes, type Item } from "../itemTypes/itemTypes";
import { UserTypes, type User } from "../userTypes/userTypes";
import { countTotalDiscount } from "./accountService";

describe("counting total discount success", () => {
  const carItem: Item = {
    itemType: ItemTypes.car,
    discountForUser: {
      free: 0,
      premium: 5,
      standard: 3,
      gold: 7,
    },
  };
  const toyItem: Item = {
    itemType: ItemTypes.toy,
    discountForUser: {
      free: 0,
      premium: 5,
      standard: 3,
      gold: 7,
    },
  };
  const foodItem: Item = {
    itemType: ItemTypes.food,
    discountForUser: {
      free: 0,
      premium: 5,
      standard: 3,
      gold: 7,
    },
  };

  it("standard user, ok items", () => {
    const standartUser: User = {
      userType: "standard",
      userName: UserTypes.standard,
      discount: 50,
    };
    expect(countTotalDiscount(standartUser, carItem)).toBe(53);
    expect(countTotalDiscount(standartUser, toyItem)).toBe(53);
    expect(countTotalDiscount(standartUser, foodItem)).toBe(53);
  });
  it("free user, ok items", () => {
    const freeUser: User = {
      userType: "free",
      userName: UserTypes.free,
      discount: 0,
    };
    expect(countTotalDiscount(freeUser, carItem)).toBe(0);
    expect(countTotalDiscount(freeUser, toyItem)).toBe(0);
    expect(countTotalDiscount(freeUser, foodItem)).toBe(0);
  });
  it("gold user, ok items", () => {
    const goldUser: User = {
      userType: "gold",
      userName: UserTypes.gold,
      discount: 70,
    };
    expect(countTotalDiscount(goldUser, carItem)).toBe(77);
    expect(countTotalDiscount(goldUser, toyItem)).toBe(77);
    expect(countTotalDiscount(goldUser, foodItem)).toBe(77);
  });
  it("premium user, ok items", () => {
    const premiumUser: User = {
      userType: "premium",
      userName: UserTypes.premium,
      discount: 90,
    };
    expect(countTotalDiscount(premiumUser, carItem)).toBe(95);
    expect(countTotalDiscount(premiumUser, toyItem)).toBe(95);
    expect(countTotalDiscount(premiumUser, foodItem)).toBe(95);
  });
  it("vip user with 100% discount", () => {
    const vipUser: User = {
      userType: "premium",
      userName: UserTypes.premium,
      discount: 100,
    };
    expect(countTotalDiscount(vipUser, carItem)).toBe(100);
    expect(countTotalDiscount(vipUser, toyItem)).toBe(100);
    expect(countTotalDiscount(vipUser, foodItem)).toBe(100);
  });
});

describe("counting total discount errors", () => {
  it("wrong user discounts", () => {
    const carItem: Item = {
      itemType: ItemTypes.car,
      discountForUser: {
        free: 0,
        premium: 5,
        standard: 3,
        gold: 7,
      },
    };
    const hackerUser: User = {
      userType: "premium",
      userName: UserTypes.premium,
      discount: 200,
    };
    const overpayingUser: User = {
      userType: "free",
      userName: UserTypes.free,
      discount: -100,
    };
    expect(() => countTotalDiscount(hackerUser, carItem)).toThrow(RangeError);
    expect(() => countTotalDiscount(overpayingUser, carItem)).toThrow(
      RangeError,
    );
  });
  it("wrong item discounts", () => {
    const wrongItem: Item = {
      itemType: ItemTypes.car,
      discountForUser: {
        free: 211,
        premium: 211,
        standard: 211,
        gold: 211,
      },
    };
    const justUser: User = {
      userType: "free",
      userName: UserTypes.free,
      discount: 0,
    };
    expect(() => countTotalDiscount(justUser, wrongItem)).toThrow(RangeError);
    expect(() => countTotalDiscount(justUser, wrongItem)).toThrow(RangeError);
  });
});
