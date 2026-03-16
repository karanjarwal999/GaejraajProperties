const sampleProducts = [
  { id: 1, name: 'Product One', slug: 'product-one' },
  { id: 2, name: 'Product Two', slug: 'product-two' },
];

export default function ProductsPage() {
  return (
    <section>
      <h1>Product Listing</h1>
      <ul>
        {sampleProducts.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </section>
  );
}
