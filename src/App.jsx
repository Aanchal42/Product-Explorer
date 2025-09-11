import { useEffect, useState } from 'react';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import ProductList from './components/ProductList';

function App() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchProducts = async () => {
    setLoading(true);
    setError('');
    let url = 'https://dummyjson.com/products';

    if (searchQuery) {
      url = `https://dummyjson.com/products/search?q=${searchQuery}`;
    } else if (category) {
      url = `https://dummyjson.com/products/category/${category}`;
    }

     try {
  const res = await fetch(url);
  const data = await res.json();
  console.log('API response:', data); // Debug log

  if (data && Array.isArray(data.products)) {
    setProducts(data.products);
  } else {
    setProducts([]);
    setError('No products found.');
  }
} catch (err) {
  console.error('Fetch error:', err); // Debug log
  setError('Failed to fetch products.');
}
  };

  useEffect(() => {
    fetchProducts();
  }, [searchQuery, category]);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold text-center mb-6">🛍️ Product Explorer</h1>
      <div className="flex flex-col md:flex-row gap-4 justify-center mb-6">
        <SearchBar onSearch={setSearchQuery} />
        <CategoryFilter onSelect={setCategory} />
      </div>
      {loading && <p className="text-center">Loading...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}
      <ProductList products={products} />
    </div>
  );
}

export default App;