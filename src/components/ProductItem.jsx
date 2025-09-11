function ProductItem({ product, favorites, onToggleFavorite }) {
  const isFavorite = favorites.some((fav) => fav.id === product.id);

  return (
    <div className="product-card">
      <img src={product.thumbnail} alt={product.title} className="product-image" />
      <h3>{product.title}</h3>
      <p>💰 ₹{product.price}</p>
      <p>⭐ {product.rating}</p>
      <button onClick={() => onToggleFavorite(product)}>
        {isFavorite ? '💔 Remove' : '❤️ Add to Favorites'}
      </button>
    </div>
  );
}

export default ProductItem;