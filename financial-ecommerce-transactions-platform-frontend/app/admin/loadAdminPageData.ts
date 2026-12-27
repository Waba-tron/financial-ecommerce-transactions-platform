import { getProducts, type Product } from "@/actions/products";
import { getProductTypes, type ProductType } from "@/actions/product-types";
import type { ApiResponse } from "@/lib/apiError";

export type AdminPageData = {
  products: Product[];
  productTypes: ProductType[];
};

/** Loads everything the admin products page renders, failing on the first error. */
export async function loadAdminPageData(params: {
  page: number;
  pageSize: number;
}): Promise<ApiResponse<AdminPageData>> {
  const [productsResponse, productTypesResponse] = await Promise.all([
    getProducts(params),
    getProductTypes(),
  ]);

  if (!productsResponse.ok) return productsResponse;
  if (!productTypesResponse.ok) return productTypesResponse;

  return {
    ok: true,
    data: {
      products: productsResponse.data.items,
      productTypes: productTypesResponse.data,
    },
  };
}
