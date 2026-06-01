import React, { useState, useMemo } from 'react';
import ProductCard from './ProductCard.jsx';
import { PRODUCTS_PER_PAGE } from '../utils/constants.js';

export default function ProductGrid({ products, showFilters = true }) {
  const [search, setSearch] = useState('');
  const [selectedSubCat, setSelectedSubCat] = useState('');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);

  // Dynamic sub-categories from current products
  const subCategories = useMemo(() =>
    [...new Set(products.map(p => p.subCategory))].sort(),
    [products]
  );

  // Filter + sort
  const filtered = useMemo(() => {
    let result = products;

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.subCategory.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    if (selectedSubCat) {
      result = result.filter(p => p.subCategory === selectedSubCat);
    }

    if (sort === 'price-asc') result = [...result].sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') result = [...result].sort((a, b) => b.price - a.price);
    // 'newest' = default CSV order (already newest first if maintained in sheet)

    return result;
  }, [products, search, selectedSubCat, sort]);

  const totalPages = Math.ceil(filtered.length / PRODUCTS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * PRODUCTS_PER_PAGE, page * PRODUCTS_PER_PAGE);

  function handleFilter(val) {
    setSelectedSubCat(val);
    setPage(1);
  }

  function handleSearch(val) {
    setSearch(val);
    setPage(1);
  }

  return (
    <div>
      {showFilters && (
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          {/* Search */}
          <div className="relative flex-1">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={e => handleSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-200 text-sm focus:outline-none focus:border-burgundy-500"
            />
          </div>

          {/* Sub-category filter */}
          {subCategories.length > 1 && (
            <select
              value={selectedSubCat}
              onChange={e => handleFilter(e.target.value)}
              className="border border-gray-200 px-3 py-2.5 text-sm text-charcoal focus:outline-none focus:border-burgundy-500 bg-white"
            >
              <option value="">All Categories</option>
              {subCategories.map(sc => (
                <option key={sc} value={sc}>{sc}</option>
              ))}
            </select>
          )}

          {/* Sort */}
          <select
            value={sort}
            onChange={e => { setSort(e.target.value); setPage(1); }}
            className="border border-gray-200 px-3 py-2.5 text-sm text-charcoal focus:outline-none focus:border-burgundy-500 bg-white"
          >
            <option value="newest">Newest First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      )}

      {/* Result count */}
      {showFilters && (
        <p className="text-sm text-gray-400 mb-4">
          Showing {paginated.length} of {filtered.length} products
        </p>
      )}

      {/* Grid */}
      {paginated.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <svg className="w-12 h-12 mx-auto mb-3 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="font-display text-lg">No products found</p>
          <button onClick={() => { setSearch(''); setSelectedSubCat(''); }} className="mt-3 text-sm text-burgundy-700 underline">
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {paginated.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-8">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-3 py-2 border border-gray-200 text-sm disabled:opacity-40 hover:border-burgundy-500 hover:text-burgundy-700 transition-colors"
          >
            ←
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`w-9 h-9 text-sm border transition-colors ${
                p === page
                  ? 'bg-burgundy-700 text-white border-burgundy-700'
                  : 'border-gray-200 hover:border-burgundy-500 hover:text-burgundy-700'
              }`}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-3 py-2 border border-gray-200 text-sm disabled:opacity-40 hover:border-burgundy-500 hover:text-burgundy-700 transition-colors"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
