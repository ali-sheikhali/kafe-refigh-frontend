import { apiRequest } from "@/lib/api";
import { CreateOrderPayload, OrderResponse } from "./types";
import { ApiError } from "@/lib/api/ApiError";
import toast from "react-hot-toast";

export async function createOrder(
  payload: CreateOrderPayload,
): Promise<OrderResponse> {
  try {
    return await apiRequest<OrderResponse>("/orders/", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  } catch (error) {
    if (error instanceof ApiError) {
      toast.error(error.message);
    } else {
      toast.error("ارتباط با سرور برقرار نشد.");
      console.error(error);
    }
    throw error;
  }
}
