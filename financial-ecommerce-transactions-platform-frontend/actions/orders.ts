"use server";

import { apiGet, apiPost } from "@/lib/apiClient";
import type { ApiResponse } from "@/lib/apiError";

export type OrderItem = {
  id: number;
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

export type Order = {
  id: number;
  userId: number;
  status: number;
  total: number;
  createdDate: string;
  checkoutUrl: string | null;
  items: OrderItem[];
};

export async function checkout(): Promise<ApiResponse<Order>> {
  return apiPost<Order>("/api/orders/checkout", undefined, "Could not start checkout. Please try again.");
}

export async function getMyOrders(): Promise<ApiResponse<Order[]>> {
  return apiGet<Order[]>("/api/orders/my-orders", "Failed to load your orders.");
}
