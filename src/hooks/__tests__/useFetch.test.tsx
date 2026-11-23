import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import useFetch from "../useFetch";

function mockJsonResponse(body: unknown, ok = true, status = 200): Response {
  return {
    ok,
    status,
    json: async () => body,
  } as Response;
}

describe("useFetch", () => {
  it("fetches data and caches subsequent calls for the same URL", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(mockJsonResponse({ ok: true }));

    const { result, unmount } = renderHook(() =>
      useFetch<{ ok: boolean }>("/api/test-cache")
    );

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.data).toEqual({ ok: true });
    expect(result.current.error).toBeNull();
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    unmount();

    const { result: second } = renderHook(() =>
      useFetch<{ ok: boolean }>("/api/test-cache")
    );
    await waitFor(() => expect(second.current.data).toEqual({ ok: true }));
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it("clears stale errors when refetch succeeds", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(mockJsonResponse({}, false, 500))
      .mockResolvedValueOnce(mockJsonResponse({ recovered: true }));

    const { result } = renderHook(() =>
      useFetch<{ recovered: boolean }>("/api/test-retry")
    );

    await waitFor(() => expect(result.current.error).toContain("500"));
    expect(result.current.data).toBeNull();

    act(() => {
      result.current.refetch();
    });

    await waitFor(() => expect(result.current.data).toEqual({ recovered: true }));
    expect(result.current.error).toBeNull();
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  it("skips fetching when enabled is false", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");

    const { result } = renderHook(() =>
      useFetch("/api/disabled", { enabled: false })
    );

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(result.current.loading).toBe(false);
    expect(result.current.data).toBeNull();
  });

  it("aborts in-flight requests on unmount", () => {
    let capturedSignal: AbortSignal | undefined;
    vi.spyOn(globalThis, "fetch").mockImplementation((_url, init) => {
      capturedSignal = init?.signal ?? undefined;
      return new Promise(() => {});
    });

    const { unmount } = renderHook(() => useFetch("/api/pending"));
    expect(capturedSignal?.aborted).toBe(false);

    unmount();
    expect(capturedSignal?.aborted).toBe(true);
  });
});
