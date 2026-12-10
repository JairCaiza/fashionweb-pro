import { businessConfig } from "../config/business.config";

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat(businessConfig.locale, {
    style: "currency",
    currency: businessConfig.currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
