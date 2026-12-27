"use server";

import { apiGet } from "@/lib/apiClient";
import type { ApiResponse } from "@/lib/apiError";

export type ProductType = {
  id: number;
  name: string;
  description: string | null;
};

export async function getProductTypes(): Promise<ApiResponse<ProductType[]>> {
  return apiGet<ProductType[]>("/api/product-types", "Failed to load product types.");
}
