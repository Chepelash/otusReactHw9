import { ItemTypes, type Item } from "./itemTypes";

describe("item setup", () => {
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

  it("car type", () => {
    expect(carItem).toEqual({
      itemType: "Car",
      discountForUser: {
        free: 0,
        premium: 5,
        standard: 3,
        gold: 7,
      },
    });
  });

  it("toy type", () => {
    expect(toyItem).toEqual({
      itemType: "Toy",
      discountForUser: {
        free: 0,
        premium: 5,
        standard: 3,
        gold: 7,
      },
    });
  });

  it("food type", () => {
    expect(foodItem).toEqual({
      itemType: "Food",
      discountForUser: {
        free: 0,
        premium: 5,
        standard: 3,
        gold: 7,
      },
    });
  });
});
