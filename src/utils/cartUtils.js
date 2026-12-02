export function sanitizeCart(value, products) {
  const seen = new Set();
  return (Array.isArray(value) ? value : [])
    .filter((item) => {
      if (
        !item ||
        seen.has(item.id) ||
        !products.some((p) => p.id === item.id && p.isAvailable) ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1 ||
        item.quantity > 99
      )
        return false;
      seen.add(item.id);
      return true;
    })
    .map(({ id, quantity }) => ({ id, quantity }));
}
export function cartTotals(items, products, promo) {
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) =>
      sum +
      (products.find((p) => p.id === item.id)?.price || 0) * item.quantity,
    0,
  );
  const discount = promo === "STUDENT10" ? Math.round(subtotal * 0.1) : 0;
  return { count, subtotal, discount, total: subtotal - discount };
}
