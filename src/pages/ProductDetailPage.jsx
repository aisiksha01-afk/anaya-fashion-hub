import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts.js';
import { getImageUrl, getSizeArray } from '../data/products.js';
import { buildWhatsAppMessage, WHATSAPP_URL } from '../utils/constants.js';
import ProductCard from '../components/ProductCard.jsx';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { products, loading, getById } = useProducts();
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);

  if (loading) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center text-gray-400">
          <div className="w-12 h-12 border-2 border-burgundy-700 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p>Loading product...</p>
        </div>
      </div>
    );
  }

  const product = getById(id);
  if (!product) return <Navigate to="/" replace />;

  const sizes = getSizeArray(product.sizes);
  const related = products
    .filter(p => p.subCategory === product.subCategory && p.id !== product.id)
    .slice(0, 4);

  const handleOrder = () => {
    if (sizes.length > 0 && !selectedSize) {
      alert('Please select a size before ordering.');
      return;
    }
    const url = buildWhatsAppMessage({
      productName: product.name,
      productCode: product.id,
      price: product.price,
      size: selectedSize || product.sizes,
      quantity,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="page-enter pt-20 md:pt-24">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100 px-4 py-3">
        <div className="max-w-7xl mx-auto text-sm text-gray-400">
          <Link to="/" className="hover:text-burgundy-700">Home</Link>
          <span className="mx-2">›</span>
          <Link to={`/collection/${product.category.toLowerCase()}`} className="hover:text-burgundy-700">
            {product.category}'s Collection
          </Link>
          <span className="mx-2">›</span>
          <span className="text-charcoal">{product.id}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[3/4] bg-gray-50 overflow-hidden">
              {imgError ? (
                <div className="w-full h-full flex flex-col items-center justify-center text-gray-300">
                  <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-sm mt-2">Image coming soon</p>
                  <p className="text-xs mt-1">{product.id}</p>
                </div>
              ) : (
                <img
                  src={getImageUrl(product.image)}
                  alt={`${product.name} ${product.id}`}
                  className="w-full h-full object-cover"
                  onError={() => setImgError(true)}
                />
              )}
            </div>
            {product.newArrival && (
              <div className="absolute top-3 left-3 bg-burgundy-700 text-white text-xs px-3 py-1 font-700 tracking-widest uppercase">
                New Arrival
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <p className="text-xs text-gray-400 tracking-widest uppercase mb-1">{product.subCategory}</p>
            <h1 className="font-display text-3xl md:text-4xl text-charcoal mb-1">{product.name}</h1>
            <p className="text-sm text-gray-400 mb-4">Product Code: <span className="font-700 text-charcoal">{product.id}</span></p>

            <div className="text-3xl font-display text-burgundy-700 font-semibold mb-6">₹{product.price}</div>

            <p className="text-gray-600 text-sm leading-relaxed mb-6">{product.description}</p>

            {/* Size selector */}
            {sizes.length > 0 && (
              <div className="mb-6">
                <p className="text-sm font-700 text-charcoal tracking-wider uppercase mb-3">
                  Select Size
                </p>
                <div className="flex flex-wrap gap-2">
                  {sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[44px] h-11 px-3 border text-sm font-700 transition-all ${
                        selectedSize === size
                          ? 'bg-burgundy-700 border-burgundy-700 text-white'
                          : 'border-gray-300 text-charcoal hover:border-burgundy-500'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <p className="text-sm font-700 text-charcoal tracking-wider uppercase mb-3">Quantity</p>
              <div className="flex items-center border border-gray-300 w-32">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-10 h-11 flex items-center justify-center text-charcoal hover:bg-gray-50 text-lg"
                >
                  −
                </button>
                <span className="flex-1 text-center font-700 text-charcoal">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="w-10 h-11 flex items-center justify-center text-charcoal hover:bg-gray-50 text-lg"
                >
                  +
                </button>
              </div>
            </div>

            {/* Order button */}
            <button
              onClick={handleOrder}
              className="btn-whatsapp text-base py-4 w-full justify-center mb-3"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Order on WhatsApp
            </button>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-sm py-3 w-full justify-center"
            >
              Ask a Question
            </a>

            {/* Info pills */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-50 p-3">
                <svg className="w-4 h-4 text-burgundy-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Pan India Delivery
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-50 p-3">
                <svg className="w-4 h-4 text-burgundy-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                3 Day Exchange
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-50 p-3">
                <svg className="w-4 h-4 text-burgundy-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                UPI / Bank / Cash
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-50 p-3">
                <svg className="w-4 h-4 text-burgundy-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Quality Assured
              </div>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-16">
            <div className="text-center mb-8">
              <p className="section-subtitle mb-1">You May Also Like</p>
              <h2 className="section-title">Related Products</h2>
              <div className="w-16 h-0.5 bg-burgundy-700 mx-auto mt-3" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
