import React, { useState } from 'react';
import { Star, Plus, Minus, Eye, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const ProductCard = ({ product, onQuickView }) => {
  const { addToCart } = useCart();
  const [multiplierQuantity, setMultiplierQuantity] = useState(1);

  const handleQuantityChange = (e) => {
    const val = parseInt(e.target.value, 10);
    if (!isNaN(val) && val >= 1) {
      setMultiplierQuantity(val);
    } else if (e.target.value === '') {
      setMultiplierQuantity('');
    }
  };

  const handleBlur = () => {
    if (!multiplierQuantity || multiplierQuantity < 1) {
      setMultiplierQuantity(1);
    }
  };

  const incrementMultiplier = () => {
    setMultiplierQuantity((prev) => (Number(prev) || 0) + 1);
  };

  const decrementMultiplier = () => {
    setMultiplierQuantity((prev) => Math.max(1, (Number(prev) || 1) - 1));
  };

  const handleAddToCart = () => {
    const qty = Math.max(1, Number(multiplierQuantity) || 1);
    addToCart(product, qty);
  };

  return (
    <div className="product-card glass-card">
      {product.badge && <span className="product-badge">{product.badge}</span>}

      <div className="product-image-wrapper">
        <img src={product.image} alt={product.name} loading="lazy" />
        <div className="quick-view-overlay">
          <button className="quick-view-btn" onClick={() => onQuickView(product)}>
            <Eye size={16} /> Quick View
          </button>
        </div>
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-title">{product.name}</h3>

        <div className="product-rating">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={14}
              fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
              strokeWidth={1.5}
            />
          ))}
          <span className="rating-count">
            {product.rating} ({product.reviews})
          </span>
        </div>

        <div className="product-bottom">
          <div className="price-row">
            <span className="product-price">
              <span className="currency-symbol">$</span>
              {product.price.toLocaleString()}
            </span>
          </div>

          {/* Multiple Quantity Stepper & Add to Cart (Requirement #5) */}
          <div className="quantity-multiplier-container">
            <div className="quantity-stepper" title="Select quantity to add">
              <button
                type="button"
                className="stepper-btn"
                onClick={decrementMultiplier}
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>
              <input
                type="number"
                className="stepper-input"
                min="1"
                value={multiplierQuantity}
                onChange={handleQuantityChange}
                onBlur={handleBlur}
              />
              <button
                type="button"
                className="stepper-btn"
                onClick={incrementMultiplier}
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>

            <button className="add-to-cart-action-btn" onClick={handleAddToCart}>
              <ShoppingCart size={16} />
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
