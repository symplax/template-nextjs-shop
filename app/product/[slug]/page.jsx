import { notFound } from 'next/navigation';
import { addToCart } from '@/app/actions';
import { oneProduct } from '@/lib/db';
import { money } from '@/lib/shop';

export default async function Product({ params }) {
  const product = await oneProduct((await params).slug);
  if (!product) notFound();
  return (
    <div className="product">
      <span className="picture" style={{ background: product.colour }} />
      <div>
        <h1>{product.name}</h1><p className="price">{money(product.price)}</p><p>{product.text}</p>
        <form action={addToCart}><input type="hidden" name="slug" value={product.slug} /><button>Add to cart</button></form>
      </div>
    </div>
  );
}
