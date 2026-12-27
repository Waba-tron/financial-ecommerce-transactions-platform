import { getMyOrders, type Order } from "@/actions/orders";
import type { ApiResponse } from "@/lib/apiError";

export type OrdersPageData = {
  orders: Order[];
};
export async function loadOrdersPageData(): Promise<ApiResponse<OrdersPageData>> {
  const ordersResponse = await getMyOrders();
  if (!ordersResponse.ok) return ordersResponse;

  return { ok: true, data: { orders: ordersResponse.data } };
}
