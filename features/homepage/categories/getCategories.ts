import { apiRequest } from "@/lib/api";
import { Category } from "./types";
import { ApiError } from "@/lib/api/ApiError";
import toast from "react-hot-toast";

export async function getCategories(): Promise<Category[]> {
  try {
    return await apiRequest<Category[]>("/categories/");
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