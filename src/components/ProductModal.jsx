import React, { useState, useEffect } from 'react';
import { X, Star, ShoppingCart, Plus, Minus, ShieldCheck, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const ProductModal = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content-box"
        style={{ maxWidth: 720, padding: 0, overflow: 'hidden' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'row', flexWrap: 'wrap' }}>
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: 16,
              right: 16,
              zIndex: 10,
              background: 'rgba(0,0,0,0.5)',
              border: 'none',
              color: 'white',
              borderRadius: '50%',
              width: 32,
              height: 32,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={18} />
          </button>

          <div style={{ flex: '1 1 300px', height: 360, background: 'var(--bg-primary)' }}>
            <img
              src={product.image}
              alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <div
            style={{
              flex: '1 1 320px',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <span className="product-category">{product.category}</span>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800, margin: '0.4rem 0' }}>
                {product.name}
              </h2>

              <div className="product-rating" style={{ marginBottom: '1rem' }}>
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                  />
                ))}
                <span className="rating-count">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                {product.description}
              </p>
            </div>

            <div>
              <div className="price-row" style={{ marginBottom: '1.25rem' }}>
                <span style={{ fontSize: '1.6rem', fontWeight: 800 }}>
                  ${product.price.toLocaleString()}
                </span>
              </div>

              {/* Quantity Stepper (Requirement #5) */}
              <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
                <div className="quantity-stepper" style={{ height: 42 }}>
                  <button
                    className="stepper-btn"
                    style={{ width: 36 }}
                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  >
                    <Minus size={16} />
                  </button>
                  <input
                    type="number"
                    className="stepper-input"
                    value={quantity}
                    onChange={(e) => {
                      const v = parseInt(e.target.value, 10);
                      if (!isNaN(v) && v >= 1) setQuantity(v);
                    }}
                    style={{ width: 48, fontSize: '1rem' }}
                  />
                  <button
                    className="stepper-btn"
                    style={{ width: 36 }}
                    onClick={() => setQuantity((prev) => prev + 1)}
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <button
                  className="add-to-cart-action-btn"
                  style={{ height: 42, fontSize: '0.95rem' }}
                  onClick={handleAddToCart}
                >
                  <ShoppingCart size={18} />
                  <span>Add to Cart (+{quantity})</span>
                </button>
              </div>

              <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Truck size={14} /> Free Shipping Over $50
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <ShieldCheck size={14} /> Official Warranty
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
