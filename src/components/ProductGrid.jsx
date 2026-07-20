import React from 'react';
import { ProductCard } from './ProductCard';
import { SearchX } from 'lucide-react';

export const ProductGrid = ({ products, isLoading, onQuickView, onResetSearch }) => {
  if (isLoading) {
    return (
      <div className="products-grid">
        {[...Array(8)].map((_, index) => (
          <div key={index} className="skeleton-card">
            <div className="skeleton-box" style={{ height: 200, width: '100%' }} />
            <div className="skeleton-box" style={{ height: 20, width: '40%' }} />
            <div className="skeleton-box" style={{ height: 24, width: '80%' }} />
            <div className="skeleton-box" style={{ height: 30, width: '50%', marginTop: 'auto' }} />
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div
        className="glass-panel"
        style={{
          padding: '4rem 2rem',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem',
          color: 'var(--text-muted)',
          margin: '2rem 0',
        }}
      >
        <SearchX size={56} style={{ color: 'var(--text-muted)' }} />
        <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)' }}>No Matching Products Found</h3>
        <p style={{ maxWidth: 400 }}>Try searching for another keyword or switching product categories.</p>
        <button
          className="modal-btn secondary"
          onClick={onResetSearch}
          style={{ marginTop: '0.5rem' }}
        >
          Reset Search Filters
        </button>
      </div>
    );
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
      ))}
    </div>
  );
};
