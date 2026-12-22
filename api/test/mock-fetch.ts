import { vi } from "vitest";

/**
 * Replaces global fetch for one test. `routes` maps "METHOD url-prefix" to a queue of
 * replies; each reply is used once. Anything else throws, so no test reaches the network.
 */
export function mockFetch(routes: Record<string, unknown[]>) {
  const queues = Object.entries(routes).map(([key, replies]) => ({ key, replies: [...replies] }));
  const spy = vi.spyOn(globalThis, "fetch").mockImplementation(async (input, init) => {
    const req = new Request(input as RequestInfo, init as RequestInit);
    const hit = queues.find((q) => `${req.method} ${req.url}`.startsWith(q.key) && q.replies.length > 0);
    if (!hit) throw new Error(`unexpected fetch: ${req.method} ${req.url}`);
    return Response.json(hit.replies.shift());
  });
  return { spy, pending: () => queues.reduce((n, q) => n + q.replies.length, 0) };
}
