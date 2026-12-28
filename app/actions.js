'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { cartLines, readCart } from '@/lib/cart';
import { oneProduct, query } from '@/lib/db';

const save = async (cart) => (await cookies()).set('cart', JSON.stringify(cart), { httpOnly: true, sameSite: 'lax', maxAge: 60 * 60 * 24 * 30, path: '/' });

export async function addToCart(form) {
  const product = await oneProduct(String(form.get('slug')));
  if (!product) return;
  const cart = await readCart();
  await save({ ...cart, [product.slug]: Math.min(99, (cart[product.slug] ?? 0) + 1) });
  redirect('/cart');
}

export async function removeFromCart(form) {
  const { [String(form.get('slug'))]: _gone, ...cart } = await readCart();
  await save(cart);
  redirect('/cart');
}

/** Saves the order. Nothing is paid here: connect Paystack or Flutterwave where it says so. */
export async function placeOrder(form) {
  const field = (name, max) => String(form.get(name) ?? '').trim().slice(0, max);
  const name = field('name', 100), phone = field('phone', 30), address = field('address', 500);
  const { lines, total } = await cartLines();
  if (!lines.length || !name || !phone || !address) redirect('/checkout?missing=1');
  // Payment goes here, before the order is saved.
  const [order] = await query('INSERT INTO shop_orders (name, phone, address, total, items) VALUES ($1, $2, $3, $4, $5) RETURNING id',
    [name, phone, address, total, JSON.stringify(lines.map(({ slug, price, count }) => ({ slug, price, count })))]);
  await save({});
  redirect(`/checkout?done=${order.id}`);
}
