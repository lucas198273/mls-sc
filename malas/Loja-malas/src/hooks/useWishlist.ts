// src/hooks/useWishlist.ts
import { useState, useEffect, useCallback } from 'react';

export type WishlistItem = {
  productId: string;
  productName: string;
  productImage: string;
  productPrice: number;
  addedAt: number;
};

const STORAGE_KEY = 'wishlist';

function useWishlist() {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadWishlist = async () => {
      setLoading(true);
      const localRaw = localStorage.getItem(STORAGE_KEY);
      setItems(localRaw ? JSON.parse(localRaw) : []);
      setLoading(false);
    };

    loadWishlist();
  }, []);

  const addToWishlist = useCallback(async (product: {
    id: string;
    name: string;
    image: string;
    price: number;
  }) => {
    setItems(prevItems => {
      if (prevItems.some(i => i.productId === product.id)) return prevItems;

      const newItem: WishlistItem = {
        productId: product.id,
        productName: product.name,
        productImage: product.image,
        productPrice: product.price,
        addedAt: Date.now()
      };
      const newItems = [...prevItems, newItem];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newItems));
      return newItems;
    });
  }, []);

  const removeFromWishlist = useCallback(async (productId: string) => {
    setItems(prevItems => {
      const newItems = prevItems.filter(i => i.productId !== productId);
      if (newItems.length === 0) {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newItems));
      }
      return newItems;
    });
  }, []);

  const isFavorite = useCallback((productId: string) => {
    return items.some(i => i.productId === productId);
  }, [items]);

  return {
    items,
    loading,
    addToWishlist,
    removeFromWishlist,
    isFavorite,
  };
}

// ✅ APENAS ISSO – exporta a função
export default useWishlist;
