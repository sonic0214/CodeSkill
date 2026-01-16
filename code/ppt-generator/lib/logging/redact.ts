const BEARER_TOKEN_REGEX = /Bearer\s+[^\s]+/gi;

export function redactSecrets(
  message: string,
  secrets: string[] = [],
): string {
  let result = message;

  for (const secret of secrets) {
    if (secret) {
      result = result.split(secret).join("[REDACTED]");
    }
  }

  return result.replace(BEARER_TOKEN_REGEX, "Bearer [REDACTED]");
}
