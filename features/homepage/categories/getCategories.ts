import { apiRequest } from "@/lib/api";
import { Category } from "./types";

export async function getCategories(): Promise<Category[]> {
  try {
    return await apiRequest<Category[]>("/categories/");
  } catch (error) {
    const digest =
      error instanceof Error ? (error as Error & { digest?: string }).digest : undefined;
    if (digest !== "HANGING_PROMISE_REJECTION") {
      console.error("Failed to fetch categories:", error);
    }
    return [];
  }
}
