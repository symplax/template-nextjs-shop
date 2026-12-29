import Link from 'next/link';
import { readCart } from '@/lib/cart';
import { shop } from '@/lib/shop';
import './style.css';

export const metadata = { title: shop.name, description: `${shop.headline}. ${shop.line}.` };

export default async function Layout({ children }) {
  const count = Object.values(await readCart()).reduce((n, c) => n + c, 0);
  return (
    <html lang="en">
      <body>
        <header><Link href="/">{shop.name}</Link><Link href="/cart" className="cart">Cart{count > 0 && <b>{count}</b>}</Link></header>
        <main>{children}</main>
        <footer><span>{shop.name}</span><span>{shop.line}</span></footer>
      </body>
    </html>
  );
}
