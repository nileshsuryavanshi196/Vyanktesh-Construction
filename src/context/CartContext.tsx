"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { ServiceItem } from "@/data/services";

export interface CartItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  coverImage: string;
  price: number | null;
  unit: string;
  quantity: number;
  notes?: string;
}

interface CartContextType {
  items: CartItem[];
  addItem: (service: ServiceItem, quantity?: number, notes?: string) => void;
  removeItem: (serviceId: string) => void;
  updateQuantity: (serviceId: string, quantity: number) => void;
  updateNotes: (serviceId: string, notes: string) => void;
  clearCart: () => void;
  isInCart: (serviceId: string) => boolean;
  totalCount: number;
  estimatedTotal: number;
  hasPriceOnRequest: boolean;
  isLoaded: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "vyanktesh_quote_cart_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount (SSR safe)
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch (err) {
      console.warn("Unable to read cart from localStorage:", err);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save to localStorage whenever items change
  useEffect(() => {
    if (!isLoaded) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      console.warn("Unable to save cart to localStorage:", err);
    }
  }, [items, isLoaded]);

  const addItem = (service: ServiceItem, quantity = 1, notes = "") => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === service.id);
      if (existing) {
        return prev.map((i) =>
          i.id === service.id
            ? {
                ...i,
                quantity: i.quantity + quantity,
                notes: notes || i.notes,
              }
            : i
        );
      }
      return [
        ...prev,
        {
          id: service.id,
          slug: service.slug,
          title: service.title,
          category: service.category,
          coverImage: service.coverImage,
          price: service.startingPrice,
          unit: service.unit,
          quantity: quantity,
          notes: notes,
        },
      ];
    });
  };

  const removeItem = (serviceId: string) => {
    setItems((prev) => prev.filter((i) => i.id !== serviceId));
  };

  const updateQuantity = (serviceId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(serviceId);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.id === serviceId ? { ...i, quantity } : i))
    );
  };

  const updateNotes = (serviceId: string, notes: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === serviceId ? { ...i, notes } : i))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const isInCart = (serviceId: string) => {
    return items.some((i) => i.id === serviceId);
  };

  const totalCount = items.length;

  const estimatedTotal = items.reduce((acc, curr) => {
    if (curr.price) {
      return acc + curr.price * curr.quantity;
    }
    return acc;
  }, 0);

  const hasPriceOnRequest = items.some((i) => i.price === null);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        updateNotes,
        clearCart,
        isInCart,
        totalCount,
        estimatedTotal,
        hasPriceOnRequest,
        isLoaded,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
