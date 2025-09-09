import React from 'react';

export default function ProductItem({ product, isFav, onToggleFav }) {
  const imageUrl = product.thumbnail || product.images?.[0];

  return (
    <div
      className="card"
      style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8 }}
    >
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={product.title}
          style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 8 }}
        />
      ) : (
        <div style={{ height: 140, background: '#f0f0f0', display:'flex',alignItems:'center',justifyContent:'center' }}>
          No Image
        </div>
      )}

      <h4 style={{ margin: '8px 0 4px' }}>{product.title}</h4>
      <p style={{ margin: 0 }}>₹{product.price} • ⭐ {product.rating}</p>

      <div
        style={{
          marginTop: 8,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <button onClick={onToggleFav}>{isFav ? '♥' : '♡'} Favorite</button>
        <button>View</button>
      </div>
    </div>
  );
}
