import { describe, it, expect } from "vitest";
import { catalog, cartTotal, checkout, setQuantity } from "../../lib/cart";
describe("retail transactions", () => {
  it("keeps prices in integer cents", () => {
    expect(cartTotal({ cup: 3, book: 2 }, catalog)).toBe(7800);
  });
  it("enforces stock and rejects fractional or negative quantities", () => {
    for (const qty of [9, 1.5, -1, NaN, Infinity])
      expect(() => setQuantity({}, catalog[0], qty)).toThrow();
  });
  it("removes zero quantities without mutating the input", () => {
    const cart = { cup: 2 };
    expect(setQuantity(cart, catalog[0], 0)).toEqual({});
    expect(cart).toEqual({ cup: 2 });
  });
  it("deducts inventory and snapshots a receipt", () => {
    const result = checkout({ cup: 2, lamp: 1 }, catalog);
    expect(result.receipt.total).toBe(10000);
    expect(result.products[0].stock).toBe(6);
    expect(result.products[2].stock).toBe(2);
    expect(catalog[0].stock).toBe(8);
  });
  it("rejects empty carts, unknown products and invalid checkout stock", () => {
    expect(() => checkout({}, catalog)).toThrow();
    expect(() => checkout({ unknown: 1 }, catalog)).toThrow();
    expect(() => checkout({ lamp: 4 }, catalog)).toThrow();
    expect(() => checkout({ cup: 0 }, catalog)).toThrow();
  });
});
