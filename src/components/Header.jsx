import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, X, Sun, Moon } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Header = ({ searchQuery, setSearchQuery }) => {
  const { totalItemsCount, toggleCart } = useCart();
  const [theme, setTheme] = useState(() => localStorage.getItem('app_theme') || 'dark');
  const [isBumping, setIsBumping] = useState(false);

  // Apply theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('app_theme', theme);
  }, [theme]);

  // Trigger bump animation when total quantity changes
  useEffect(() => {
    if (totalItemsCount === 0) return;
    setIsBumping(true);
    const timer = setTimeout(() => setIsBumping(false), 300);
    return () => clearTimeout(timer);
  }, [totalItemsCount]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <header className="site-header glass-panel">
      <div className="header-inner">
        {/* Brand Logo & Name */}
        <a href="#" className="brand-title">
          <ShoppingBag size={28} />
          <span>Boutique Store</span>
        </a>

        {/* Search Box Component (Requirement #4) */}
        <div className="search-container">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search products or categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              className="search-clear"
              onClick={() => setSearchQuery('')}
              title="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Header Actions */}
        <div className="header-actions">
          {/* Theme Toggle Button */}
          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Cart Button with Total Quantity Badge (Requirement #3) */}
          <button className="cart-trigger-btn" onClick={toggleCart}>
            <ShoppingBag size={20} />
            <span>Cart</span>
            <span className={`cart-count-badge ${isBumping ? 'bump' : ''}`}>
              {totalItemsCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
