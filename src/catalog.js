// Equal-price results should be ordered by SKU, regardless of warehouse response order.
export function cheapestFirst(products) {
  return products.toSorted((a, b) => {
    if (a.price !== b.price) return a.price - b.price;
    if (a.sku === b.sku) return 0;
    return a.sku < b.sku ? -1 : 1;
  });
}
