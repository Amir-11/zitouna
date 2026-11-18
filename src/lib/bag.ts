export type BagItem = { variantId: number; quantity: number; handle: string };

export function deliveryCost(subtotal: number) {
  return subtotal >= 90 || subtotal === 0 ? 0 : 8;
}

export function checkoutUrl(items: BagItem[]) {
  const entries = items.filter((item) => item.quantity > 0).map((item) => `${item.variantId}:${item.quantity}`);
  return entries.length ? `https://skarvo.tn/cart/${entries.join(",")}` : "https://skarvo.tn/collections/all";
}