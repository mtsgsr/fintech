import React from "react";

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

const responseCache = new Map<string, CacheEntry<unknown>>();
const DEFAULT_CACHE_TTL_MS = 60_000;

export function clearFetchCache(): void {
  responseCache.clear();
}

export interface UseFetchOptions extends RequestInit {
  /** Set to false to skip fetching (e.g. when a feature toggle is off). */
  enabled?: boolean;
  /** In-memory cache TTL in milliseconds. Set to 0 to disable caching. */
  cacheTtlMs?: number;
}

export interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

function getCacheKey(url: RequestInfo | URL): string | null {
  if (typeof url === "string") return url;
  if (url instanceof URL) return url.toString();
  return null;
}

function useFetch<T>(
  url: RequestInfo | URL,
  options?: UseFetchOptions
): FetchState<T> {
  const {
    enabled = true,
    cacheTtlMs = DEFAULT_CACHE_TTL_MS,
    ...requestInit
  } = options ?? {};

  const [data, setData] = React.useState<T | null>(null);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<string | null>(null);
  const [reloadToken, setReloadToken] = React.useState(0);

  const requestInitRef = React.useRef<RequestInit>(requestInit);
  requestInitRef.current = requestInit;

  const bypassCacheRef = React.useRef(false);

  const refetch = React.useCallback(() => {
    bypassCacheRef.current = true;
    setReloadToken(token => token + 1);
  }, []);

  React.useEffect(() => {
    if (!enabled) {
      setLoading(false);
      return;
    }

    const cacheKey = getCacheKey(url);
    const shouldUseCache =
      cacheKey !== null && cacheTtlMs > 0 && !bypassCacheRef.current;

    if (shouldUseCache) {
      const cached = responseCache.get(cacheKey) as CacheEntry<T> | undefined;
      if (cached && Date.now() - cached.timestamp < cacheTtlMs) {
        setData(cached.data);
        setError(null);
        setLoading(false);
        return;
      }
    }

    bypassCacheRef.current = false;
    const controller = new AbortController();
    const { signal } = controller;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(url, {
          signal,
          ...requestInitRef.current,
        });
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        const json = (await response.json()) as T;
        if (!signal.aborted) {
          if (cacheKey !== null && cacheTtlMs > 0) {
            responseCache.set(cacheKey, { data: json, timestamp: Date.now() });
          }
          setData(json);
        }
      } catch (err) {
        if (!signal.aborted) {
          setError(
            err instanceof Error ? err.message : "An unexpected error occurred"
          );
        }
      } finally {
        if (!signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      controller.abort();
    };
  }, [url, enabled, cacheTtlMs, reloadToken]);

  return { data, loading, error, refetch };
}

export default useFetch;
