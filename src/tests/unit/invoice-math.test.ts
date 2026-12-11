import { describe, expect, it } from "vitest";
import {
  calculateBalanceDueCents,
  calculateInvoiceTotals,
  calculateLineTotalCents,
} from "@/lib/services/invoice-math";

describe("invoice-math", () => {
  it("calculates line item totals accurately", () => {
    expect(
      calculateLineTotalCents({
        description: "Web development",
        quantity: 2,
        unitPriceCents: 50000, // R500.00
      })
    ).toBe(100000);
  });

  it("calculates subtotal, VAT, and total for multiple items", () => {
    const totals = calculateInvoiceTotals(
      [
        { description: "Design", quantity: 1, unitPriceCents: 100000 },
        { description: "Hosting", quantity: 2, unitPriceCents: 25000 },
      ],
      15
    );

    expect(totals).toEqual({
      subtotalCents: 150000,
      taxCents: 22500,
      totalCents: 172500,
    });
  });

  it("calculates remaining balance after partial payments", () => {
    expect(calculateBalanceDueCents(172500, [50000, 22500])).toBe(100000);
    expect(calculateBalanceDueCents(172500, [172500])).toBe(0);
  });

  it("throws an error on negative prices or tax rates", () => {
    expect(() =>
      calculateLineTotalCents({
        description: "Invalid",
        quantity: 1,
        unitPriceCents: -100,
      })
    ).toThrow();

    expect(() => calculateInvoiceTotals([], -5)).toThrow();
  });
});
