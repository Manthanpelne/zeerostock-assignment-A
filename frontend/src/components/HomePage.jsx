import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { debounce } from 'lodash';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({ q: '', category: '', minPrice: '', maxPrice: '' });
  const [error, setError] = useState('');
 const [loading, setLoading] = useState(false)
 
 
 
  const fetchProducts = async (currentFilters) => {
   
    if (
      currentFilters.minPrice && 
      currentFilters.maxPrice && 
      Number(currentFilters.minPrice) > Number(currentFilters.maxPrice)
    ) {
      setError("Min price cannot exceed Max price");
      return; 
    }

    setError(''); 
    setLoading(true)
    try {
      const { data } = await axios.get('https://zeerostock-assignment-a.onrender.com/api/search', { 
        params: currentFilters 
      });
      setProducts(data);
    } catch (err) {
      console.error("Backend error:", err.response?.data?.message);
      setError(err.response?.data?.message)
    }
    finally{
      setLoading(false)
    }
  };

  const debouncedFetch = useCallback(
    debounce((filter) => fetchProducts(filter), 500),
    []
  );

  // 3. Triggers whenever filters change
  useEffect(() => {
    debouncedFetch(filters);
    return () => debouncedFetch.cancel();
  }, [filters, debouncedFetch]);


  return (
    <div className="p-8 max-w-6xl mx-auto bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Zeerostock Inventory</h1>
      
      {/* Filters Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 bg-white p-6 rounded-lg shadow-sm">
        <input 
          type="text" placeholder="Search products..." 
          className="border p-2 rounded"
          onChange={(e) => setFilters({...filters, q: e.target.value})}
        />
        <select 
          className="border p-2 rounded"
          onChange={(e) => setFilters({...filters, category: e.target.value})}
        >
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Industrial">Industrial</option>
           <option value="Construction">Construction</option>
          <option value="Energy">Energy</option>
           <option value="Safety">Safety</option>
        </select>
        <input 
          type="number" placeholder="Min Price" 
          className="border p-2 rounded"
          onChange={(e) => setFilters({...filters, minPrice: e.target.value})}
        />
        <input 
          type="number" placeholder="Max Price" 
          className="border p-2 rounded"
          onChange={(e) => setFilters({...filters, maxPrice: e.target.value})}
        />
      </div>

      {error && <p className="text-red-500 font-bold mb-4">Error : {error}</p>}

      {/* Results Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {products.length > 0 ? (
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p._id} className="border-t">
                  <td className="p-4 font-medium">{p.name}</td>
                  <td className="p-4 text-gray-600">{p.category}</td>
                  <td className="p-4 text-green-600">₹{p.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="p-10 text-center text-gray-500">
            {loading ? "Searching..." : "No results found."}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;