// src/components/ProductList.jsx
import React from 'react';
import ProductItem from './ProductItem';

export default function ProductList({ products, favorites, onToggleFav }) {
  if (!products.length) return <div>No products found.</div>;
  return (
    <div className="grid" style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))',gap:16}}>
      {products.map(p => (
        <ProductItem key={p.id} product={p} isFav={favorites.includes(p.id)} onToggleFav={() => onToggleFav(p.id)} />
      ))}
    </div>
  );
}
