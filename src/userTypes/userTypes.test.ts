import { UserTypes, type User } from "./userTypes";

describe("user setup", () => {
  const standartUser: User = {
    userType: "standard",
    userName: UserTypes.standard,
    discount: 50,
  };
  const freeUser: User = {
    userType: "free",
    userName: UserTypes.free,
    discount: 0,
  };
  const goldUser: User = {
    userType: "gold",
    userName: UserTypes.gold,
    discount: 70,
  };
  const premiumUser: User = {
    userType: "premium",
    userName: UserTypes.premium,
    discount: 90,
  };
  const overpayingUser: User = {
    userType: "free",
    userName: UserTypes.free,
    discount: -100,
  };

  it("standartUser", () =>
    expect(standartUser).toEqual({
      userName: "Standard",
      userType: "standard",
      discount: 50,
    }));

  it("freeUser", () =>
    expect(freeUser).toEqual({
      userName: "Free",
      userType: "free",
      discount: 0,
    }));

  it("goldUser", () =>
    expect(goldUser).toEqual({
      userName: "Gold",
      userType: "gold",
      discount: 70,
    }));

  it("premiumUser", () =>
    expect(premiumUser).toEqual({
      userName: "Premium",
      userType: "premium",
      discount: 90,
    }));

  it("overpayingUser", () =>
    expect(overpayingUser).toEqual({
      userName: "Free",
      userType: "free",
      discount: -100,
    }));
});
