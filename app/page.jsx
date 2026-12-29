import Link from 'next/link';
import Picture from './components/picture';
import { allProducts } from '@/lib/db';
import { money, shop } from '@/lib/shop';

export const dynamic = 'force-dynamic';

export default async function Home() {
  return (
    <>
      <section className="hero">
        <div><h1>{shop.headline}</h1><p>{shop.line}</p><a className="button" href="#products">See the products</a></div>
        <img src={shop.cover} alt="" width={400} height={400} />
      </section>
      <ul className="grid" id="products">
        {(await allProducts()).map((p) => (
          <li key={p.id}><Link href={`/product/${p.slug}`}><Picture product={p} /><span className="name">{p.name}</span><span className="cost">{money(p.price)}</span></Link></li>
        ))}
      </ul>
    </>
  );
}
