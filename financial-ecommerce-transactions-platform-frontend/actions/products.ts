"use server";

import { apiDelete, apiGet, apiPost, apiPut } from "@/lib/apiClient";
import type { ApiResponse } from "@/lib/apiError";

export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  productTypeId: number;
  productTypeName: string;
};

export type PagedProducts = {
  items: Product[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasPrevious: boolean;
  hasNext: boolean;
};

export type ProductValuesInput = {
  name: string;
  description: string;
  price: number;
  productTypeId: number;
};

export async function getProducts(params: {
  productTypeId?: number;
  search?: string;
  page?: number;
  pageSize?: number;
}): Promise<ApiResponse<PagedProducts>> {
  const query = new URLSearchParams();

  if (params.productTypeId != null) query.set("productTypeId", String(params.productTypeId));
  if (params.search?.trim()) query.set("search", params.search.trim());

  query.set("page", String(params.page ?? 1));
  query.set("pageSize", String(params.pageSize ?? 20));

  return apiGet<PagedProducts>(`/api/products?${query.toString()}`, "Failed to load products.");
}

export async function createProduct(product: ProductValuesInput): Promise<ApiResponse<Product>> {
  return apiPost<Product>("/api/products", product, "Could not save the product. Please try again.");
}

export async function updateProduct(
  id: number,
  product: ProductValuesInput,
): Promise<ApiResponse<Product>> {
  return apiPut<Product>(`/api/products/${id}`, product, "Could not save the product. Please try again.");
}

export async function deleteProduct(id: number): Promise<ApiResponse<void>> {
  return apiDelete(`/api/products/${id}`, "Could not delete the product. Please try again.");
}
