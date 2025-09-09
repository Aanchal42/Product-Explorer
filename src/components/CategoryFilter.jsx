// src/components/CategoryFilter.jsx
import React from 'react';
export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div>
      <h3>Categories</h3>
      <ul style={{listStyle:'none', paddingLeft:0}}>
        {categories.map(cat => (
          <li key={cat}>
            <button
              onClick={() => onSelect(cat)}
              style={{fontWeight: cat === selected ? 'bold' : 'normal', margin:'4px 0'}}
            >
              {cat}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
