import Link from 'next/link';
import { placeOrder } from '@/app/actions';
import { cartLines } from '@/lib/cart';
import { money } from '@/lib/shop';

export default async function Checkout({ searchParams }) {
  const { done, missing } = await searchParams;
  if (done) return <><h1>Thank you</h1><p>We have your order and will call you about delivery.</p><p><Link href="/">Back to the shop</Link></p></>;
  const { lines, total } = await cartLines();
  if (!lines.length) return <><h1>Your cart is empty</h1><p><Link href="/">See what is new</Link></p></>;
  return (
    <form action={placeOrder} className="checkout">
      <h1>Check out</h1>
      {missing && <p role="alert">Fill in all three, please.</p>}
      <label>Name<input name="name" required maxLength={100} autoComplete="name" /></label>
      <label>Phone<input name="phone" type="tel" required maxLength={30} autoComplete="tel" /></label>
      <label>Address<textarea name="address" required maxLength={500} rows={3} autoComplete="street-address" /></label>
      <button>Order for {money(total)}</button>
    </form>
  );
}
