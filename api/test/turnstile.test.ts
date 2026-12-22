import { describe, it, expect, afterEach, vi } from "vitest";
import { verifyTurnstile } from "../src/lib/turnstile";
import { mockFetch } from "./mock-fetch";

const VERIFY = "POST https://challenges.cloudflare.com/turnstile/v0/siteverify";

afterEach(() => vi.restoreAllMocks());

describe("turnstile", () => {
  it("valid token returns ok", async () => {
    const upstream = mockFetch({ [VERIFY]: [{ success: true }] });

    const r = await verifyTurnstile("secret", "good-token");
    expect(r.ok).toBe(true);
    expect(upstream.pending()).toBe(0);
  });

  it("invalid token returns ok=false with error codes", async () => {
    const upstream = mockFetch({ [VERIFY]: [{ success: false, "error-codes": ["invalid-input-response"] }] });

    const r = await verifyTurnstile("secret", "bad-token");
    expect(r.ok).toBe(false);
    expect(r.errorCodes).toContain("invalid-input-response");
    expect(upstream.pending()).toBe(0);
  });

  it("missing secret throws helpful error", async () => {
    await expect(verifyTurnstile(undefined, "x")).rejects.toThrow(/TURNSTILE_SECRET_KEY/);
  });
});
