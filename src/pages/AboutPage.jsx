import React from 'react';
import { Link } from 'react-router-dom';
import { BUSINESS, WHATSAPP_URL } from '../utils/constants.js';

export default function AboutPage() {
  return (
    <div className="page-enter pt-20 md:pt-24">
      {/* Hero */}
      <div className="bg-charcoal text-white py-14 px-4 text-center">
        <p className="font-script text-burgundy-300 text-xl mb-2">Our Story</p>
        <h1 className="font-display text-4xl md:text-5xl text-white">About Anaya Fashion Hub</h1>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-14">
        {/* About block */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <p className="section-subtitle mb-2">Who We Are</p>
            <h2 className="section-title mb-4">Fashion That Speaks</h2>
            <div className="w-12 h-0.5 bg-burgundy-700 mb-6" />
            <p className="text-gray-600 leading-relaxed mb-4">
              Anaya Fashion Hub is a premium garment wholesaler and retailer based in Ahmedabad, Gujarat.
              We specialize in stylish and affordable ladies wear and kids wear, bringing you the latest
              trends with exceptional quality.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              From elegant chiffon dresses for ladies to smart blazers for kids, every product in our
              collection is carefully selected to ensure you look and feel your best.
            </p>
            <div className="flex gap-4">
              <Link to="/collection/ladies" className="btn-primary">Shop Now</Link>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                Contact Us
              </a>
            </div>
          </div>
          <div className="bg-pearl p-8 text-center border border-gray-100">
            <img src="/logo.png" alt="Anaya Fashion Hub" className="h-40 w-auto mx-auto" />
            <p className="font-script text-burgundy-700 text-xl mt-4">{BUSINESS.tagline}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[
            { num: '48+', label: 'Products' },
            { num: '2+', label: 'Categories' },
            { num: 'Pan', label: 'India Delivery' },
            { num: '100%', label: 'Quality Assured' },
          ].map(stat => (
            <div key={stat.label} className="text-center bg-pearl p-6">
              <div className="font-display text-3xl text-burgundy-700 font-bold mb-1">{stat.num}</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Policies */}
        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {[
            {
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              ),
              title: 'Shipping Policy',
              text: 'Orders are processed within 1–2 business days. Delivery timelines vary by location across Pan India.',
            },
            {
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              ),
              title: 'Exchange Policy',
              text: 'Exchange requests accepted within 3 days of delivery. Product must be unused and in original condition.',
            },
            {
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              ),
              title: 'Payment Methods',
              text: 'We accept UPI, Bank Transfer, and Cash (where applicable) for seamless and secure payments.',
            },
          ].map(item => (
            <div key={item.title} className="bg-white p-6 border border-gray-100">
              <div className="text-burgundy-700 mb-4">{item.icon}</div>
              <h3 className="font-display text-lg mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        {/* Location & Hours */}
        <div className="bg-charcoal text-white p-8 text-center">
          <h3 className="font-display text-2xl mb-6">Find Us</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="text-gold mb-2">
                <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <p className="text-sm text-gray-300">{BUSINESS.location}</p>
            </div>
            <div>
              <div className="text-gold mb-2">
                <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-sm text-gray-300">{BUSINESS.hours}</p>
            </div>
            <div>
              <div className="text-gold mb-2">
                <svg className="w-6 h-6 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <p className="text-sm text-gray-300">{BUSINESS.whatsapp}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
