import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts.js';
import ProductGrid from '../components/ProductGrid.jsx';
import { ProductGridSkeleton } from '../components/Skeleton.jsx';

export default function CollectionPage() {
  const { category } = useParams();
  const { products, loading, categories } = useProducts();

  if (!loading && categories.length > 0) {
    const found = categories.find(c => c.toLowerCase() === category.toLowerCase());
    if (!found) return <Navigate to="/" replace />;
  }

  const displayCategory = category.charAt(0).toUpperCase() + category.slice(1);
  const categoryProducts = products.filter(
    p => p.category.toLowerCase() === category.toLowerCase()
  );

  return (
    <div className="page-enter pt-20 md:pt-24">
      {/* Banner */}
      <div className="bg-charcoal text-white py-12 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c9a96e' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative z-10">
          <p className="font-script text-burgundy-300 text-xl mb-2">Browse</p>
          <h1 className="font-display text-3xl md:text-5xl text-white mb-2">{displayCategory}'s Collection</h1>
          <p className="text-gray-400 text-sm">
            {loading ? '...' : `${categoryProducts.length} products`}
          </p>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100 px-4 py-3">
        <div className="max-w-7xl mx-auto text-sm text-gray-400">
          <a href="/" className="hover:text-burgundy-700">Home</a>
          <span className="mx-2">›</span>
          <span className="text-charcoal">{displayCategory}'s Collection</span>
        </div>
      </div>

      {/* Products */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        {loading ? (
          <ProductGridSkeleton count={12} />
        ) : (
          <ProductGrid products={categoryProducts} showFilters={true} />
        )}
      </div>
    </div>
  );
}
