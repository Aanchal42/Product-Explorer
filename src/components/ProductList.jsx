import ProductItem from './ProductItem';

function ProductList({ products, favorites, onToggleFavorite }) {
  if (!products || products.length === 0) {
    return <p className="status">No products found.</p>;
  }

  return (
    <div className="product-grid">
      {products.map((p) => (
        <ProductItem
          key={p.id}
          product={p}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}

export default ProductList;