import { apiRequest } from "@/lib/api";
import { Product } from "./types";
import { ApiError } from "@/lib/api/ApiError";
import toast from "react-hot-toast";

export async function getProducts(): Promise<Product[]> {
  try {
    return await apiRequest<Product[]>("/products/");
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