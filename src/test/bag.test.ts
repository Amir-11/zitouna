import { describe, expect, it } from "vitest";
import { deliveryCost, checkoutUrl } from "@/lib/bag";

describe("SKARVO bag", () => {
  it("charges 8 DT for delivery below 90 DT", () => {
    expect(deliveryCost(89)).toBe(8);
  });
  it("offers free delivery from 90 DT", () => {
    expect(deliveryCost(90)).toBe(0);
    expect(deliveryCost(100)).toBe(0);
  });
  it("hands selected variants and quantities to the original checkout", () => {
    expect(checkoutUrl([{ variantId: 50627228434497, quantity: 2, handle: "ghoth-scarf" }])).toBe("https://skarvo.tn/cart/50627228434497:2");
  });
});