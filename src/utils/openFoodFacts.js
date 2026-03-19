const BASE_URL = 'https://world.openfoodfacts.org/api/v0/product';

export async function lookupBarcode(barcode) {
  const res = await fetch(`${BASE_URL}/${barcode}.json`);
  if (!res.ok) throw new Error('Network error fetching product');
  const data = await res.json();
  if (data.status !== 1) throw new Error('Product not found in database');
  return data.product;
}
