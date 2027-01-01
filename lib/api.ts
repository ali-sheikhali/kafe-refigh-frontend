import { ApiError } from "./api/ApiError";
import { getApiErrorMessage } from "./api/errorMessages";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
  throw new ApiError(
    getApiErrorMessage(response.status),
    response.status
  );
}

  return response.json();
}