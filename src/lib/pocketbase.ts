import PocketBase from "pocketbase";

const DEFAULT_POCKETBASE_URL = "http://127.0.0.1:8090";

/**
 * Resolves the PocketBase base URL for server or browser execution.
 */
export function getPocketBaseUrl(): string {
  if (typeof window === "undefined") {
    return (
      process.env.POCKETBASE_URL ??
      process.env.NEXT_PUBLIC_POCKETBASE_URL ??
      DEFAULT_POCKETBASE_URL
    );
  }

  return process.env.NEXT_PUBLIC_POCKETBASE_URL ?? DEFAULT_POCKETBASE_URL;
}

/**
 * Creates a fresh PocketBase SDK client instance.
 * Create a new instance per request on the server to avoid cross-request auth state leaks.
 */
export function createPocketBaseClient(): PocketBase {
  return new PocketBase(getPocketBaseUrl());
}
