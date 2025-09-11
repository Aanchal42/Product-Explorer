function SearchBar({ onSearch }) {
  return (
    <input
      type="text"
      placeholder="Search products..."
      className="border p-2 rounded w-full md:w-64"
      onChange={(e) => onSearch(e.target.value)}
    />
  );
}

export default SearchBar;