"use client";

import { createContext, useContext, useState, useEffect } from "react";

const WishlistContext = createContext(null);

/** Provides saved wishlist tool IDs synced with localStorage. */
export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("digitools_wishlist");
      if (saved) {
        setWishlist(JSON.parse(saved));
      }
    } catch {
      // Local fallback
    }
  }, []);

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const next = prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      try {
        localStorage.setItem("digitools_wishlist", JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const removeFromWishlist = (productId) => {
    setWishlist((prev) => {
      const next = prev.filter((id) => id !== productId);
      try {
        localStorage.setItem("digitools_wishlist", JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const clearWishlist = () => {
    setWishlist([]);
    try {
      localStorage.removeItem("digitools_wishlist");
    } catch {
      // Ignore
    }
  };

  const isInWishlist = (productId) => wishlist.includes(productId);

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        removeFromWishlist,
        clearWishlist,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}
