import { z } from "zod";

const ApiErrorBodySchema = z.object({
  error: z.string(),
});

export class HttpError extends Error {
  readonly status: number;
  readonly code: string | undefined;

  constructor(status: number, code?: string) {
    super(code ? `Erreur HTTP ${status} (${code})` : `Erreur HTTP ${status}`);
    this.name = "HttpError";
    this.status = status;
    this.code = code;
  }
}

export async function http<T>(
  path: string,
  schema: z.ZodType<T>,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  const text = await response.text();
  const body: unknown = text ? JSON.parse(text) : undefined;

  if (!response.ok) {
    const parsedError = ApiErrorBodySchema.safeParse(body);
    const code = parsedError.success ? parsedError.data.error : undefined;
    throw new HttpError(response.status, code);
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    console.error(z.prettifyError(parsed.error));
    throw new Error("Réponse inattendue du serveur");
  }

  return parsed.data;
}