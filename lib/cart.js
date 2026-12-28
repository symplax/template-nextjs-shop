import { cookies } from 'next/headers';
import { allProducts } from './db';

/** The cart is a cookie: { slug: how many }. Prices always come from the database, never from the browser. */
export async function readCart() {
  try {
    const kept = JSON.parse((await cookies()).get('cart')?.value ?? '{}');
    return Object.fromEntries(Object.entries(kept).filter(([, n]) => Number.isInteger(n) && n > 0 && n <= 99));
  } catch { return {}; }
}

export async function cartLines() {
  const cart = await readCart();
  if (!Object.keys(cart).length) return { lines: [], total: 0 };
  const lines = (await allProducts()).filter((p) => cart[p.slug]).map((p) => ({ ...p, count: cart[p.slug] }));
  return { lines, total: lines.reduce((n, l) => n + l.price * l.count, 0) };
}
