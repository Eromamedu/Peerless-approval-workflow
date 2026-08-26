export function formatCurrency(
  amount: number
): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatRelativeDate(
  dateString: string
): string {
  return dateString;
}