// src/App.jsx
import React, { useEffect, useState } from 'react';
import { fetchProducts, fetchCategories } from './api';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import ProductList from './components/ProductList';
import useDebounce from './hooks/useDebounce';

export default function App() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [q, setQ] = useState('');
  const debQ = useDebounce(q, 300);
  const [category, setCategory] = useState('all');

  // favorites from localStorage
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('favorites') || '[]'); }
    catch { return []; }
  });

  useEffect(() => {
    async function init() {
      setLoading(true);
      try {
        const cats = await fetchCategories();         // categories array
        setCategories(['all', ...cats]);
        const res = await fetchProducts({ limit: 100 }); // fetch all
        setProducts(res.products || []);
        setError(null);
      } catch (err) {
        setError(err.message || 'Failed to load');
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  // filter logic (runs when debounced search or category changes or products change)
  useEffect(() => {
    const qLower = (debQ || '').trim().toLowerCase();
    let current = products;
    if (category && category !== 'all') {
      current = current.filter(p => p.category === category);
    }
    if (qLower) {
      current = current.filter(p => p.title.toLowerCase().includes(qLower));
    }
    setFiltered(current);
  }, [products, debQ, category]);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(x=>x!==id) : [...prev, id]);
  };
  
  if (loading) return <div>Loading products…</div>;
  if (error) return <div style={{color:'red'}}>Error: {error}</div>;

  return (
    <div className="app">
      <header>
        <h1>Product Explorer</h1>
        <SearchBar value={q} onChange={setQ} />
      </header>

      <aside>
        <CategoryFilter categories={categories} selected={category} onSelect={setCategory} />
      </aside>

      <main>
        <ProductList products={filtered} favorites={favorites} onToggleFav={toggleFavorite} />
      </main>
    </div>
  );
}

