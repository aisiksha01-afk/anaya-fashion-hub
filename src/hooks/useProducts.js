import { useState, useEffect } from 'react';
import { fetchProducts } from '../data/products.js';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts()
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Dynamic categories derived from product data
  const categories = [...new Set(products.map(p => p.category))].sort();
  const subCategories = [...new Set(products.map(p => p.subCategory))].sort();

  const getByCategory = (cat) => products.filter(p => p.category === cat);
  const getBySubCategory = (sub) => products.filter(p => p.subCategory === sub);
  const getFeatured = () => products.filter(p => p.featured);
  const getNewArrivals = () => products.filter(p => p.newArrival);
  const getById = (id) => products.find(p => p.id === id);

  return {
    products,
    loading,
    error,
    categories,
    subCategories,
    getByCategory,
    getBySubCategory,
    getFeatured,
    getNewArrivals,
    getById,
  };
}
