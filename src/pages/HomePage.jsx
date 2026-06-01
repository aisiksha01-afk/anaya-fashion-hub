import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts.js';
import { BUSINESS } from '../utils/constants.js';
import ProductCard from '../components/ProductCard.jsx';
import { ProductGridSkeleton } from '../components/Skeleton.jsx';

export default function HomePage() {
  const { products, loading, getFeatured, getNewArrivals, categories } = useProducts();
  const featured = getFeatured().slice(0, 8);
  const newArrivals = getNewArrivals().slice(0, 8);

  return (
    <div className="page-enter">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-charcoal">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c9a96e' fill-opacity='0.8'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          {/* Logo */}
          <div className="mb-6 flex justify-center">
            <img src="/logo.png" alt="Anaya Fashion Hub" className="h-28 md:h-36 w-auto drop-shadow-2xl" />
          </div>

          <div className="text-gold font-script text-xl md:text-2xl mb-4 opacity-90">Welcome to</div>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-white font-bold mb-4 leading-tight">
            ANAYA FASHION HUB
          </h1>
          <p className="font-script text-burgundy-300 text-2xl md:text-3xl mb-3">Fashion That Speaks</p>
          <p className="text-gray-300 font-body text-lg mb-2">{BUSINESS.type}</p>
          <p className="text-gray-400 font-body text-sm mb-10 tracking-wide">Ladies Wear · Kids Wear · Pan India Delivery</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/collection/ladies" className="btn-primary text-base px-8 py-4">
              Shop Collection
            </Link>
            <a
              href={BUSINESS.whatsappGroup}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-base px-8 py-4 justify-center"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Join WhatsApp Group
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 animate-bounce">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="py-16 px-4 bg-pearl">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="section-subtitle mb-1">Explore</p>
            <h2 className="section-title">Shop By Category</h2>
            <div className="w-16 h-0.5 bg-burgundy-700 mx-auto mt-3" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Ladies */}
            <Link to="/collection/ladies" className="group relative overflow-hidden aspect-[4/3] bg-gray-100 block">
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent z-10" />
              <div className="absolute inset-0 bg-burgundy-900/30 group-hover:bg-burgundy-900/10 transition-colors z-10" />
              <div className="w-full h-full bg-gradient-to-br from-burgundy-100 to-champagne flex items-center justify-center">
                <svg className="w-24 h-24 text-burgundy-200" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2a5 5 0 110 10A5 5 0 0112 2zm0 12c5.33 0 8 2.67 8 4v2H4v-2c0-1.33 2.67-4 8-4z"/>
                </svg>
              </div>
              <div className="absolute bottom-6 left-6 z-20 text-white">
                <p className="font-script text-xl text-burgundy-200">Explore</p>
                <h3 className="font-display text-3xl font-bold">Ladies Collection</h3>
                <p className="text-sm text-gray-300 mt-1">Chiffon Dresses & More</p>
                <span className="mt-3 inline-block text-xs tracking-widest uppercase border-b border-white pb-0.5 group-hover:border-burgundy-300 group-hover:text-burgundy-300 transition-colors">
                  Shop Now →
                </span>
              </div>
            </Link>
            {/* Kids */}
            <Link to="/collection/kids" className="group relative overflow-hidden aspect-[4/3] bg-gray-100 block">
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent z-10" />
              <div className="w-full h-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
                <svg className="w-24 h-24 text-indigo-200" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 3a4 4 0 110 8 4 4 0 010-8zm0 10c4.42 0 8 1.79 8 4v1H4v-1c0-2.21 3.58-4 8-4z"/>
                </svg>
              </div>
              <div className="absolute bottom-6 left-6 z-20 text-white">
                <p className="font-script text-xl text-blue-200">Explore</p>
                <h3 className="font-display text-3xl font-bold">Kids Collection</h3>
                <p className="text-sm text-gray-300 mt-1">Blazers & Party Wear</p>
                <span className="mt-3 inline-block text-xs tracking-widest uppercase border-b border-white pb-0.5 group-hover:border-blue-300 group-hover:text-blue-300 transition-colors">
                  Shop Now →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="section-subtitle mb-1">Handpicked</p>
            <h2 className="section-title">Featured Products</h2>
            <div className="w-16 h-0.5 bg-burgundy-700 mx-auto mt-3" />
          </div>
          {loading ? (
            <ProductGridSkeleton count={8} />
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                {featured.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
              <div className="text-center mt-8">
                <Link to="/collection/ladies" className="btn-secondary">View All Products</Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* NEW ARRIVALS */}
      {(loading || newArrivals.length > 0) && (
        <section className="py-16 px-4 bg-pearl">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10">
              <p className="section-subtitle mb-1">Just In</p>
              <h2 className="section-title">New Arrivals</h2>
              <div className="w-16 h-0.5 bg-burgundy-700 mx-auto mt-3" />
            </div>
            {loading ? (
              <ProductGridSkeleton count={4} />
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                {newArrivals.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </div>
        </section>
      )}

      {/* WHOLESALE SECTION */}
      <section className="py-16 px-4 bg-charcoal text-white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="ornament mb-4">✦ ✦ ✦</div>
          <h2 className="font-display text-3xl md:text-4xl mb-4">Wholesale Orders</h2>
          <p className="font-script text-gold text-xl mb-6">Looking for bulk orders?</p>
          <p className="text-gray-300 font-body mb-8 leading-relaxed">
            Contact us on WhatsApp for wholesale pricing and special offers.
            We offer competitive rates for bulk purchases with fast Pan India delivery.
          </p>
          <a
            href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent('Hello Anaya Fashion Hub, I am interested in wholesale pricing. Please share details.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-base px-8 py-4 inline-flex"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Contact for Wholesale
          </a>
        </div>
      </section>

      {/* JOIN WHATSAPP GROUP */}
      <section className="py-14 px-4 bg-green-50 border-y border-green-100">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-5">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </div>
          <h2 className="font-display text-2xl md:text-3xl text-charcoal mb-3">Join Our WhatsApp Group</h2>
          <p className="text-gray-500 mb-6">Be the first to know about new arrivals, exclusive offers, and flash sales!</p>
          <a
            href={BUSINESS.whatsappGroup}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-base px-10 py-4 inline-flex"
          >
            Join Now — It's Free!
          </a>
        </div>
      </section>

      {/* INSTAGRAM SECTION */}
      <section className="py-14 px-4 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-5">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </div>
          <h2 className="font-display text-2xl md:text-3xl text-charcoal mb-2">Follow Us on Instagram</h2>
          <p className="text-gray-500 mb-2">{BUSINESS.instagramHandle}</p>
          <p className="text-gray-400 text-sm mb-6">See our latest collections and style inspirations</p>
          <a
            href={BUSINESS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white px-8 py-3 text-sm font-700 tracking-wider uppercase hover:opacity-90 transition-opacity rounded-sm"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            Follow on Instagram
          </a>
        </div>
      </section>
    </div>
  );
}
