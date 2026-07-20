import React, { useState, useEffect, useMemo } from 'react';
import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { ProductGrid } from './components/ProductGrid';
import { CartSidebar } from './components/CartSidebar';
import { ProductModal } from './components/ProductModal';
import { PRODUCTS } from './data/products';

const CATEGORIES = ['All', 'Audio & Headphones', 'Wearables', 'Computer Peripherals', 'Accessories', 'Storage'];

function ShopApp() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Simulate API loading state
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setProducts(PRODUCTS);
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  // Filter products by Search Box query (Requirement #4) and category
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase().trim());
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, selectedCategory]);

  const handleResetSearch = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  return (
    <>
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <main className="app-container">
        {/* Category Filter Chips */}
        <nav className="filter-bar" aria-label="Product categories navigation">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              className={`filter-chip ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </nav>

        {/* Product Grid & Search Results */}
        <ProductGrid
          products={filteredProducts}
          isLoading={isLoading}
          onQuickView={(prod) => setQuickViewProduct(prod)}
          onResetSearch={handleResetSearch}
        />
      </main>

      {/* Slide-over Cart Sidebar */}
      <CartSidebar />

      {/* Quick View Product Modal */}
      <ProductModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <CartProvider>
        <ShopApp />
      </CartProvider>
    </ToastProvider>
  );
}
