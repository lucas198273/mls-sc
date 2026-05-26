// src/context/WishlistContext.tsx
import { createContext, useContext, type ReactNode } from 'react';
import useWishlistHook from '../src/hooks/useWishlist';
import type { WishlistItem } from '../src/hooks/useWishlist';

interface WishlistContextValue {
  items: WishlistItem[];
  loading: boolean;
  addToWishlist: (product: { id: string; name: string; image: string; price: number }) => Promise<void>;
  removeFromWishlist: (productId: string) => Promise<void>;
  isFavorite: (productId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextValue | undefined>(undefined);

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const wishlist = useWishlistHook();
  return (
    <WishlistContext.Provider value={wishlist}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within WishlistProvider');
  }
  return context;
};