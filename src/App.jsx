import { useEffect, useState } from 'react';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import ProductList from './components/ProductList';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [page, setPage] = useState(1);
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);

  const limit = 10;
  const skip = (page - 1) * limit;

  useEffect(() => {
    const stored = localStorage.getItem('favorites');
    if (stored) setFavorites(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const fetchProducts = async () => {
    setLoading(true);
    setError('');
    let url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;

    if (searchQuery.trim()) {
      url = `https://dummyjson.com/products/search?q=${searchQuery}&limit=${limit}&skip=${skip}`;
    } else if (category) {
      url = `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`;
    }

    try {
      const res = await fetch(url);
      const data = await res.json();
      if (data && Array.isArray(data.products)) {
        setProducts(data.products);
      } else {
        setProducts([]);
        setError('No products found.');
      }
    } catch (err) {
      setError('Failed to fetch products.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!showFavorites) fetchProducts();
  }, [searchQuery, category, page, showFavorites]);

  const toggleFavorite = (product) => {
    const exists = favorites.find((fav) => fav.id === product.id);
    if (exists) {
      setFavorites(favorites.filter((fav) => fav.id !== product.id));
    } else {
      setFavorites([...favorites, product]);
    }
  };

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      {/* Header */}
      <header className="site-header">
        <h1> Product Explorer</h1>
        <button className="toggle-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? '🌞 Light Mode' : '🌙 Dark Mode'}
        </button>
      </header>

      {/* Controls */}
      <div className="controls">
        <SearchBar onSearch={setSearchQuery} />
        <CategoryFilter onSelect={setCategory} />
      </div>

      {/* View Toggle */}
      <div className="view-toggle">
        <button onClick={() => setShowFavorites(false)} disabled={!showFavorites}>All Products</button>
        <button onClick={() => setShowFavorites(true)} disabled={showFavorites}>Favorites</button>
      </div>

      {/* Content */}
      {loading && <p className="status">Loading...</p>}
      {error && <p className="status error">{error}</p>}
      {!loading && !error && (
        <>
          <ProductList
            products={showFavorites ? favorites : products}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
          {!showFavorites && (
            <div className="pagination">
              <button onClick={() => setPage((p) => Math.max(p - 1, 1))}>⬅ Prev</button>
              <span>Page {page}</span>
              <button onClick={() => setPage((p) => p + 1)}>Next ➡</button>
            </div>
          )}
        </>
      )}

      {/* Footer */}
      <footer className="site-footer">
        <p>Product Explorer by Aanchal Tiwari · © {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

export default App;