import Link from 'next/link';
import { removeFromCart } from '@/app/actions';
import Picture from '@/app/components/picture';
import { cartLines } from '@/lib/cart';
import { money } from '@/lib/shop';

export default async function Cart() {
  const { lines, total } = await cartLines();
  if (!lines.length) return <><h1>Your cart is empty</h1><p><Link href="/">See what is new</Link></p></>;
  return (
    <>
      <h1>Cart</h1>
      <ul className="lines">
        {lines.map((l) => (
          <li key={l.slug}><Picture product={l} /><span className="name">{l.name} × {l.count}</span><span>{money(l.price * l.count)}</span>
            <form action={removeFromCart}><input type="hidden" name="slug" value={l.slug} /><button className="plain" aria-label={`Remove ${l.name}`}>Remove</button></form></li>
        ))}
      </ul>
      <p className="total">Total <strong>{money(total)}</strong></p>
      <Link className="button" href="/checkout">Check out</Link>
    </>
  );
}
