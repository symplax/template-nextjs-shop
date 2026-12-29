/** A product's picture on its own colour. A product with no picture shows the colour alone. */
export default function Picture({ product, eager = false }) {
  return (
    <span className="picture" style={{ '--tint': product.colour }}>
      {product.picture && <img src={product.picture} alt="" width={400} height={400} loading={eager ? 'eager' : 'lazy'} />}
    </span>
  );
}
