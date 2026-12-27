"use server";

import { apiDelete, apiGet, apiPost, apiPut } from "@/lib/apiClient";
import type { ApiResponse } from "@/lib/apiError";

export type CartItem = {
  id: number;
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

export type Cart = {
  id: number;
  userId: number;
  items: CartItem[];
  total: number;
};

export async function getMyCart(): Promise<ApiResponse<Cart | null>> {

  return apiGet<Cart | null>("/api/cart", "Failed to load your cart.");
}

export async function addToCart(productId: number, quantity = 1): Promise<ApiResponse<Cart>> {
  return apiPost<Cart>(
    "/api/cart/items",
    { productId, quantity },
    "Could not add that to your cart. Please try again.",
  );
}

export async function updateCartItem(
  productId: number,
  quantity: number,
): Promise<ApiResponse<Cart>> {
  return apiPut<Cart>(
    `/api/cart/items/${productId}`,
    { quantity },
    "Something went wrong updating your cart. Please try again.",
  );
}

export async function removeCartItem(productId: number): Promise<ApiResponse<Cart>> {
  return apiDelete<Cart>(
    `/api/cart/items/${productId}`,
    "Could not remove that item. Please try again.",
  );
}

export async function clearCart(): Promise<ApiResponse<void>> {
  return apiDelete("/api/cart", "Could not clear your cart. Please try again.");
}
