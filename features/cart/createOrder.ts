import { apiRequest } from "@/lib/api";
import { CreateOrderPayload, OrderResponse } from "./types";

export async function createOrder(
  payload: CreateOrderPayload
): Promise<OrderResponse> {
  try {
    return await apiRequest<OrderResponse>("/orders/", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  } catch (error) {
    if (error instanceof Error) {
      console.error("Failed to create order:", error.message);
    } else {
      console.error("An unexpected error occurred:", error);
    }
    throw error;
  }
}
