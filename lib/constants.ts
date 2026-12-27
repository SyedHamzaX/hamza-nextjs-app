export const LOW_STOCK_THRESHOLD = 5;
export const MIN_NAME_LENGTH = 2;
export const MAX_NAME_LENGTH = 120;
export const MAX_DESCRIPTION_LENGTH = 1000;
export const MAX_PRICE = 100_000_000;
export const MAX_QUANTITY = 1_000_000;

const pkrFormatter = new Intl.NumberFormat("en-PK", {
  maximumFractionDigits: 2,
});

export function formatPrice(amount: number): string {
  return `Rs. ${pkrFormatter.format(amount)}`;
}
