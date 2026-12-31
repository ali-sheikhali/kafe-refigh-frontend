import { apiRequest } from "@/lib/api";
import { Product } from "./types";

export async function getProducts(): Promise<Product[]> {
  try {
    return await apiRequest<Product[]>("/products/");
  } catch (error) {
    if (error instanceof Error) {
      console.error("Failed to fetch products:", error.message);
    } else {
      console.error("An unexpected error occurred:", error);
    }
    throw error;
  }
}
