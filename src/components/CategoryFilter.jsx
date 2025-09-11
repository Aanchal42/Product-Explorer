import { useEffect, useState } from 'react';

function CategoryFilter({ onSelect }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch('https://dummyjson.com/products/categories')
      .then(res => res.json())
      .then(data => {
        const categoryNames = Array.isArray(data)
          ? data.map(cat => typeof cat === 'string' ? cat : cat.slug || cat.name)
          : [];
        setCategories(categoryNames);
      });
  }, []);

  return (
    <select onChange={(e) => onSelect(e.target.value)}>
      <option value="">All Categories</option>
      {categories.map((cat) => (
        <option key={cat} value={cat}>{cat}</option>
      ))}
    </select>
  );
}

export default CategoryFilter;