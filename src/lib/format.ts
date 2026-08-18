export function formatCurrency(amount: number) {
  if (amount === 0) {
    return "Complimentary";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatShortDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatUses(used: number, limit: number | null) {
  if (limit == null) {
    return `${used.toLocaleString()} / Unlimited`;
  }

  return `${used.toLocaleString()} / ${limit.toLocaleString()}`;
}

