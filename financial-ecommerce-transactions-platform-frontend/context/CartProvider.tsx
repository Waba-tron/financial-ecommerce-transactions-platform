"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { addToCart, clearCart, getMyCart, removeCartItem, updateCartItem, type Cart } from "@/actions/cart";
import type { ApiResponse } from "@/lib/apiError";

type CartContextValue = {
  cart: Cart | null;
  itemCount: number;
  loading: boolean;
  addItem: (productId: number, quantity?: number) => Promise<ApiResponse<void>>;
  updateItem: (productId: number, quantity: number) => Promise<ApiResponse<void>>;
  removeItem: (productId: number) => Promise<ApiResponse<void>>;
  clearCartItems: () => Promise<ApiResponse<void>>;
  loadCart: () => Promise<ApiResponse<void>>;
};

const CartContext = createContext<CartContextValue | null>(null);

/** Stores the returned cart on success, and forwards the API message on failure. */
function applyCart(
  response: ApiResponse<Cart | null>,
  setCart: (cart: Cart | null) => void,
): ApiResponse<void> {
  if (!response.ok) return response;
  setCart(response.data);
  return { ok: true, data: undefined };
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);

  const loadCart = async (): Promise<ApiResponse<void>> => {
    setLoading(true);
    try {
      return applyCart(await getMyCart(), setCart);
    } finally {
      setLoading(false);
    }
  };

  const addItem = async (productId: number, quantity = 1): Promise<ApiResponse<void>> =>
    applyCart(await addToCart(productId, quantity), setCart);

  const updateItem = async (productId: number, quantity: number): Promise<ApiResponse<void>> =>
    applyCart(await updateCartItem(productId, quantity), setCart);

  const removeItem = async (productId: number): Promise<ApiResponse<void>> =>
    applyCart(await removeCartItem(productId), setCart);

  const clearCartItems = async (): Promise<ApiResponse<void>> => {
    const response = await clearCart();
    if (!response.ok) return response;
    setCart(null);
    return { ok: true, data: undefined };
  };

  const itemCount = cart?.items.reduce((sum, item) => sum + item.quantity, 0) ?? 0;

  const value = { cart, itemCount, loading, addItem, updateItem, removeItem, clearCartItems, loadCart };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}

export function useLoadCart() {
  const { loadCart } = useCart();
  useEffect(() => {
    loadCart();
  }, []);
}
