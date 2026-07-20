import React, { useState } from 'react';
import { ShoppingBag, X, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { ConfirmModal } from './ConfirmModal';
import { useToast } from '../context/ToastContext';

export const CartSidebar = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalItemsCount,
    totalPrice,
  } = useCart();
  const { addToast } = useToast();

  // State for confirmation modals (Requirement #1)
  const [itemToRemove, setItemToRemove] = useState(null);
  const [showCheckoutConfirm, setShowCheckoutConfirm] = useState(false);

  const handleConfirmRemoveItem = () => {
    if (itemToRemove) {
      removeFromCart(itemToRemove.product.id);
      addToast(`Removed "${itemToRemove.product.name}" from cart`, 'info');
      setItemToRemove(null);
    }
  };

  const handleConfirmCheckout = () => {
    clearCart();
    addToast('Order placed successfully! Thank you for your purchase.', 'success');
    setShowCheckoutConfirm(false);
    setIsCartOpen(false);
  };

  return (
    <>
      {/* Background Overlay */}
      <div
        className={`cart-overlay ${isCartOpen ? 'open' : ''}`}
        onClick={() => setIsCartOpen(false)}
      />

      {/* Cart Drawer */}
      <aside className={`cart-drawer ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-drawer-header">
          <div className="cart-drawer-title">
            <ShoppingBag size={22} className="accent-text" />
            <span>Shopping Cart ({totalItemsCount})</span>
          </div>
          <button
            className="close-drawer-btn"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        <div className="cart-items-scroll">
          {cart.length === 0 ? (
            <div className="cart-empty-view">
              <ShoppingBag size={56} strokeWidth={1.2} />
              <p>Your shopping cart is currently empty</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.product.id} className="cart-item-card">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="cart-item-img"
                />
                <div className="cart-item-info">
                  <div className="cart-item-top">
                    <span className="cart-item-name">{item.product.name}</span>
                    {/* Item Deletion Confirmation Trigger (Requirement #1) */}
                    <button
                      className="remove-item-btn"
                      onClick={() => setItemToRemove(item)}
                      title="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginTop: '0.5rem',
                    }}
                  >
                    <span className="cart-item-price">
                      ${item.product.price.toLocaleString()}
                    </span>

                    {/* Quantity Stepper for multiples (Requirement #5) */}
                    <div className="quantity-stepper">
                      <button
                        className="stepper-btn"
                        onClick={() => {
                          if (item.quantity === 1) {
                            setItemToRemove(item);
                          } else {
                            updateQuantity(item.product.id, item.quantity - 1);
                          }
                        }}
                      >
                        <Minus size={12} />
                      </button>
                      <input
                        type="number"
                        className="stepper-input"
                        value={item.quantity}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10);
                          if (!isNaN(val)) {
                            if (val <= 0) {
                              setItemToRemove(item);
                            } else {
                              updateQuantity(item.product.id, val);
                            }
                          }
                        }}
                        style={{ width: 36, height: 28, fontSize: '0.85rem' }}
                      />
                      <button
                        className="stepper-btn"
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="total-summary-row">
              <span>Total Amount</span>
              <span style={{ color: 'var(--accent-color)' }}>
                ${totalPrice.toLocaleString()}
              </span>
            </div>

            {/* Checkout Confirmation Trigger (Requirement #1) */}
            <button
              className="checkout-action-btn"
              onClick={() => setShowCheckoutConfirm(true)}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </aside>

      {/* Confirmation Dialog for Item Removal (Requirement #1) */}
      <ConfirmModal
        isOpen={Boolean(itemToRemove)}
        onClose={() => setItemToRemove(null)}
        onConfirm={handleConfirmRemoveItem}
        title="Confirm Item Removal"
        description={
          itemToRemove
            ? `Are you sure you want to remove "${itemToRemove.product.name}" from your cart?`
            : ''
        }
        confirmText="Remove Item"
        cancelText="Keep Item"
        variant="danger"
      />

      {/* Confirmation Dialog for Checkout (Requirement #1) */}
      <ConfirmModal
        isOpen={showCheckoutConfirm}
        onClose={() => setShowCheckoutConfirm(false)}
        onConfirm={handleConfirmCheckout}
        title="Confirm Order Checkout"
        description={`You are purchasing a total of ${totalItemsCount} item(s) for $${totalPrice.toLocaleString()}. Would you like to place your order now?`}
        confirmText="Place Order"
        cancelText="Continue Shopping"
        variant="info"
      />
    </>
  );
};
