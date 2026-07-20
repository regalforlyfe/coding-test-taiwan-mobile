import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, X } from 'lucide-react';

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success', itemDetails = null) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type, itemDetails }]);

    // Auto dismiss after 3.5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="toast-container" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast-card ${toast.type}`}>
            {toast.itemDetails?.image ? (
              <img
                src={toast.itemDetails.image}
                alt=""
                style={{ width: 40, height: 40, borderRadius: 6, objectFit: 'cover' }}
              />
            ) : (
              <CheckCircle2 size={22} style={{ color: 'var(--success-color)', flexShrink: 0 }} />
            )}
            <div style={{ flex: 1 }}>
              <div className="toast-message">{toast.message}</div>
              {toast.itemDetails?.quantity && (
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Qty: +{toast.itemDetails.quantity}
                </div>
              )}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};
