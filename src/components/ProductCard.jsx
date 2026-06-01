import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { getImageUrl } from '../data/products.js';

export default function ProductCard({ product }) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link
      to={`/product/${product.id}`}
      className="group block bg-white card-hover overflow-hidden border border-gray-100"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[3/4] bg-gray-50">
        {imgError ? (
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-300">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs mt-2">{product.id}</span>
          </div>
        ) : (
          <img
            src={getImageUrl(product.image)}
            alt={`${product.name} - ${product.id}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        )}

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.newArrival && (
            <span className="bg-burgundy-700 text-white text-xs px-2 py-0.5 font-700 tracking-wider">NEW</span>
          )}
          {product.featured && (
            <span className="bg-gold text-white text-xs px-2 py-0.5 font-700 tracking-wider">FEATURED</span>
          )}
        </div>

        {/* Stock badge */}
        {product.stockStatus !== 'in' && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white text-charcoal text-sm font-700 px-4 py-1 tracking-widest uppercase">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="text-xs text-gray-400 tracking-widest uppercase mb-0.5">{product.subCategory}</p>
        <h3 className="font-display text-base text-charcoal leading-tight">{product.name}</h3>
        <p className="text-xs text-gray-400 mb-1">#{product.id}</p>
        <div className="flex items-center justify-between mt-2">
          <span className="font-display text-lg text-burgundy-700 font-semibold">₹{product.price}</span>
          <span className="text-xs text-gray-400">Sizes: {product.sizes}</span>
        </div>
      </div>
    </Link>
  );
}
