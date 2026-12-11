import { InvoiceTotals, LineItem } from "@/lib/types/invoice";

export function calculateLineTotalCents(item: LineItem): number {
  if (item.quantity < 0 || item.unitPriceCents < 0) {
    throw new Error("Quantity and unit price must be non-negative");
  }
  return Math.round(item.quantity * item.unitPriceCents);
}

export function calculateInvoiceTotals(
  items: LineItem[],
  taxRatePercent: number
): InvoiceTotals {
  if (taxRatePercent < 0) {
    throw new Error("Tax rate cannot be negative");
  }

  const subtotalCents = items.reduce(
    (sum, item) => sum + calculateLineTotalCents(item),
    0
  );

  const taxCents = Math.round(subtotalCents * (taxRatePercent / 100));
  const totalCents = subtotalCents + taxCents;

  return {
    subtotalCents,
    taxCents,
    totalCents,
  };
}

export function calculateBalanceDueCents(
  totalCents: number,
  paymentsCents: number[]
): number {
  const totalPaidCents = paymentsCents.reduce((sum, payment) => {
    if (payment <= 0) {
      throw new Error("Payment amount must be greater than zero");
    }
    return sum + payment;
  }, 0);

  return Math.max(0, totalCents - totalPaidCents);
}
