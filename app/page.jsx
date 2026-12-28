import Link from 'next/link';
import { allProducts } from '@/lib/db';
import { money, shop } from '@/lib/shop';

export const dynamic = 'force-dynamic';

export default async function Home() {
  return (
    <>
      <section className="hero"><h1>{shop.headline}</h1><p>{shop.line}</p></section>
      <ul className="grid">
        {(await allProducts()).map((p) => (
          <li key={p.id}><Link href={`/product/${p.slug}`}><span className="picture" style={{ background: p.colour }} />{p.name}<small>{money(p.price)}</small></Link></li>
        ))}
      </ul>
    </>
  );
}
