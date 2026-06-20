export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    maximumFractionDigits: 0
  }).format(value);
}

export function formatDateRange(startDate: string, endDate: string) {
  return `${startDate} · ${endDate}`;
}

export function formatDateLabel(date: string) {
  return date.replaceAll("-", "/");
}
