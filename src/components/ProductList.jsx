import ProductItem from './ProductItem';

function ProductList({ products }) {
  if (!products || products.length === 0) {
    return <p className="text-center text-gray-500">No products found.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {products.map(p => (
        <ProductItem key={p.id} product={p} />
      ))}
    </div>
  );
}

export default ProductList;