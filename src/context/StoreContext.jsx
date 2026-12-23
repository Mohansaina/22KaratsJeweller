'use client';
import React, { createContext, useContext, useState } from 'react';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);
  const [bagItems, setBagItems] = useState([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [formNotice, setFormNotice] = useState('');

  const showNotice = (message, duration = 3600) => {
    setFormNotice(message);
    setTimeout(() => setFormNotice(''), duration);
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addToCart = (product, openDrawer = false) => {
    setBagItems((prev) => {
      if (product.isCustomGrillz) {
        return [...prev, { ...product, cartKey: `${product.id}-${Date.now()}` }];
      }
      if (prev.some((p) => p.id === product.id)) {
        return prev;
      }
      return [...prev, { ...product, cartKey: product.id }];
    });
    showNotice(`Added "${product.title}" to your Cart.`);
    if (openDrawer) {
      setBagOpen(true);
    }
  };

  const removeFromCart = (cartKey) => {
    setBagItems((prev) => prev.filter((p) => (p.cartKey || p.id) !== cartKey));
  };

  const clearCart = () => {
    setBagItems([]);
  };

  return (
    <StoreContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        bagItems,
        addToCart,
        removeFromCart,
        clearCart,
        bagOpen,
        setBagOpen,
        appointmentOpen,
        setAppointmentOpen,
        formNotice,
        showNotice,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
