import { apiRequest } from "@/lib/api";
import { Category } from "./types";

export async function getCategories(): Promise<Category[]> {
  try {
    return await apiRequest<Category[]>("/categories/");
  } catch (error) {
    if (error instanceof Error) {
      console.error("Failed to fetch categories:", error.message);
    } else {
      console.error("An unexpected error occurred:", error);
    }
    throw error
  }
}
