export type ApiError = {
  message?: string;
  errorCode?: string;
  statusCode?: number;
  validationErrors?: Record<string, string[]>;
};

export type AuthApiError = ApiError;

export function parseApiError(body: unknown): ApiError | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  const pick = (camel: string, pascal: string) => b[camel] ?? b[pascal];

  const message = pick("message", "Message");
  const errorCode = pick("errorCode", "ErrorCode");
  const statusCode = pick("statusCode", "StatusCode");
  const validationErrors = pick("validationErrors", "ValidationErrors");

  return {
    message: typeof message === "string" ? message : undefined,
    errorCode: typeof errorCode === "string" ? errorCode : undefined,
    statusCode: typeof statusCode === "number" ? statusCode : undefined,
    validationErrors:
      validationErrors && typeof validationErrors === "object"
        ? (validationErrors as Record<string, string[]>)
        : undefined,
  };
}

export type ApiSuccess<T> = { ok: true; data: T };

export type ApiFailure = {
  ok: false;
  error: string;
  errorCode?: string;
  validationErrors?: Record<string, string[]>;
};

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

/** Reads an error body off a failed Response, never throwing on malformed JSON. */
export async function readApiError(response: Response): Promise<ApiError> {
  const body = await response.json().catch(() => null);
  const parsed = parseApiError(body);

  return { ...parsed, statusCode: parsed?.statusCode ?? response.status };
}

export function extractAuthApiError(rawErrorObject: unknown): ApiError | null {

  const authErrorObject = rawErrorObject as { cause?: { err?: { message?: string } }; message?: string };
  const errorObject = authErrorObject?.cause?.err?.message ?? authErrorObject?.message;

  if (!errorObject) return null;
  try {
    return parseApiError(JSON.parse(errorObject));
  } catch {
    return null;
  }
}

/** Flattens a failure's per-field validation errors into a displayable list. */
export function validationMessages(failure: ApiFailure): string[] {
  return Object.values(failure.validationErrors ?? {}).flat();
}
