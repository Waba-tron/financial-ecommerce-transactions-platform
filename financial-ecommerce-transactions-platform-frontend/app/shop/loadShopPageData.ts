import { getProductTypes, type ProductType } from "@/actions/product-types";
import type { ApiResponse } from "@/lib/apiError";

export type ShopPageData = {
  productTypes: ProductType[];
};

export async function loadShopPageData(): Promise<ApiResponse<ShopPageData>> {
  const productTypesResponse = await getProductTypes();
  if (!productTypesResponse.ok) return productTypesResponse;

  return { ok: true, data: { productTypes: productTypesResponse.data } };
}
