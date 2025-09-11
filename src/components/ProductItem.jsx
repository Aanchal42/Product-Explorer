function ProductItem({ product }) {
  return (
    <div className="border rounded p-4 shadow hover:shadow-lg transition">
      <img src={product.thumbnail} alt={product.title} className="w-full h-40 object-cover mb-2" />
      <h3 className="text-lg font-semibold">{product.title}</h3>
      <p>💰 ₹{product.price}</p>
      <p>⭐ {product.rating}</p>
    </div>
  );
}

export default ProductItem;