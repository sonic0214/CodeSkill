export const DEFAULT_MAX_BODY_CHARS = 100_000;

export class PayloadTooLargeError extends Error {
  constructor(message: string = "Payload too large") {
    super(message);
    this.name = "PayloadTooLargeError";
  }
}

export class InvalidJsonError extends Error {
  constructor(message: string = "Invalid JSON") {
    super(message);
    this.name = "InvalidJsonError";
  }
}

export async function parseJsonWithLimit<T>(
  request: Request,
  maxChars: number = DEFAULT_MAX_BODY_CHARS,
): Promise<T> {
  const text = await request.text();

  if (text.length > maxChars) {
    throw new PayloadTooLargeError();
  }

  try {
    return JSON.parse(text) as T;
  } catch {
    throw new InvalidJsonError();
  }
}
