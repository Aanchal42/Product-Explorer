const BASE = 'https://dummyjson.com';

export async function fetchProducts({ limit, skip, category, q } = {}) {
  try {
    let url = `${BASE}/products`;

    // If category filter is applied
    if (category) {
      url = `${BASE}/products/category/${encodeURIComponent(category)}`;
    }
    // If search query is applied
    else if (q) {
      url = `${BASE}/products/search?q=${encodeURIComponent(q)}`;
    }
    // For pagination
    else if (limit != null || skip != null) {
      const params = [];
      if (limit != null) params.push(`limit=${limit}`);
      if (skip != null) params.push(`skip=${skip}`);
      url = `${url}?${params.join('&')}`;
    }

    const res = await fetch(url);
    if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);

    return await res.json(); // contains { products, total, skip, limit }
  } catch (err) {
    console.error("fetchProducts error:", err);
    throw err;
  }
}

export async function fetchCategories() {
  const res = await fetch(`${BASE}/products/categories`);
  if (!res.ok) throw new Error('Failed to load categories');
  const data = await res.json();

  if (Array.isArray(data) && typeof data[0] === 'object') {
    return data.map(cat => cat.name); 
  }
  return data;
}



export async function fetchProductById(id) {
  try {
    const res = await fetch(`${BASE}/products/${id}`);
    if (!res.ok) throw new Error(`Failed to load product id=${id}`);
    return await res.json();
  } catch (err) {
    console.error("fetchProductById error:", err);
    throw err;
  }
}
