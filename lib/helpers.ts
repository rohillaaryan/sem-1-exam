import { Item } from "./types";

// give symbol a default value of "$" and return the symbol followed by the price.
export function formatPrice(price: number, symbol: string = "$"): string {
  return `${symbol}${price.toFixed(2)}`;
}

// apply the discount rule from the brief.
export function orderTotal(price: number, qty: number): number {
  if (qty >= 10) {
    return price * qty * 0.9;
  }
  return price * qty;
}

// return the label for each stock count, as described in the brief.
export function stockLabel(count: number): string {
  switch (count) {
    case 0:
      return "Sold out";
    case 1:
      return "Last one";
    default:
      return "In stock";
  }
}

//  count the items whose stock is 0.
export function countSoldOut(items: Item[]): number {
  return items.filter(item => item.stock === 0).length;
}
