import { readApiError, type ApiFailure, type ApiResponse } from "@/lib/apiError";
import { API_URL, authHeaders } from "@/lib/authHeaders";

async function toFailure(response: Response, fallbackError: string): Promise<ApiFailure> {
  const parsed = await readApiError(response);

  return {
    ok: false,
    error: parsed.message ?? fallbackError,
    errorCode: parsed.errorCode,
    validationErrors: parsed.validationErrors,
  };
}

export async function apiGet<T>(
  path: string,
  fallbackError = "Could not load this. Please try again.",
): Promise<ApiResponse<T>> {

  const response = await fetch(`${API_URL}${path}`, {
    method: "GET",
    headers: await authHeaders(),
    cache: "no-store",
  });

  if (!response.ok) return toFailure(response, fallbackError);

  return { ok: true, data: (await response.json()) as T };
}

export async function apiPost<T>(
  path: string,
  body?: unknown,
  fallbackError = "Something went wrong. Please try again.",
): Promise<ApiResponse<T>> {

  const response = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: await authHeaders(),
    body: JSON.stringify(body),
    cache: "no-store",
  });

  if (!response.ok) return toFailure(response, fallbackError);

  return { ok: true, data: (await response.json()) as T };
}

export async function apiPut<T>(
  path: string,
  body?: unknown,
  fallbackError = "Something went wrong. Please try again.",
): Promise<ApiResponse<T>> {

  const response = await fetch(`${API_URL}${path}`, {
    method: "PUT",
    headers: await authHeaders(),
    body: JSON.stringify(body),
    cache: "no-store",
  });

  if (!response.ok) return toFailure(response, fallbackError);

  return { ok: true, data: (await response.json()) as T };
}

export async function apiPatch<T>(
  path: string,
  body?: unknown,
  fallbackError = "Something went wrong. Please try again.",
): Promise<ApiResponse<T>> {

  const response = await fetch(`${API_URL}${path}`, {
    method: "PATCH",
    headers: await authHeaders(),
    body: JSON.stringify(body),
    cache: "no-store",
  });

  if (!response.ok) return toFailure(response, fallbackError);

  return { ok: true, data: (await response.json()) as T };
}

export async function apiDelete<T = void>(
  path: string,
  fallbackError = "Could not delete this. Please try again.",
): Promise<ApiResponse<T>> {

  const response = await fetch(`${API_URL}${path}`, {
    method: "DELETE",
    headers: await authHeaders(),
    cache: "no-store",
  });

  if (!response.ok) return toFailure(response, fallbackError);

  if (response.status === 204) return { ok: true, data: undefined as T };

  return { ok: true, data: (await response.json()) as T };
}
