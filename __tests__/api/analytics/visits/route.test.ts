/**
 * Tests for GET /api/analytics/visits.
 * @vercel/kv is mocked; NextResponse.json is replaced with a plain object.
 */

import type { NextRequest } from "next/server";
import { GET } from "@/app/api/analytics/visits/route";

jest.mock("next/server", () => ({
  NextResponse: {
    json: (body: unknown, init?: { status?: number }) => ({
      status: init?.status ?? 200,
      body,
    }),
  },
}));

jest.mock("@vercel/kv", () => ({
  kv: { set: jest.fn(), incr: jest.fn(), get: jest.fn() },
}));

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { kv } = require("@vercel/kv") as {
  kv: { set: jest.Mock; incr: jest.Mock; get: jest.Mock };
};

interface MockResponse {
  status: number;
  body: { visits: number; monthlyVisits: number };
}

function makeRequest(headers: Record<string, string> = {}): NextRequest {
  return new Request("http://localhost/api/analytics/visits", {
    headers,
  }) as unknown as NextRequest;
}

async function callGet(headers: Record<string, string> = {}) {
  return (await GET(makeRequest(headers))) as unknown as MockResponse;
}

beforeEach(() => {
  jest.clearAllMocks();
  jest.useFakeTimers().setSystemTime(new Date("2026-11-29T10:00:00Z"));
  kv.get.mockImplementation(async (key: string) => (key === "visits:total" ? 42 : 7));
});

afterEach(() => {
  jest.useRealTimers();
});

describe("GET /api/analytics/visits", () => {
  it("counts a first visit of the day and returns the totals", async () => {
    kv.set.mockResolvedValue("OK");

    const res = await callGet({ "x-forwarded-for": "203.0.113.5, 10.0.0.1" });

    expect(kv.set).toHaveBeenCalledWith("visit:203.0.113.5:2026-11-29", "1", {
      nx: true,
      ex: 86400,
    });
    expect(kv.incr).toHaveBeenCalledWith("visits:total");
    expect(kv.incr).toHaveBeenCalledWith("visits:2026-11");
    expect(res).toEqual({ status: 200, body: { visits: 42, monthlyVisits: 7 } });
  });

  it("does not count a repeat visit from the same IP on the same day", async () => {
    kv.set.mockResolvedValue(null);

    const res = await callGet({ "cf-connecting-ip": "198.51.100.9" });

    expect(kv.set).toHaveBeenCalledWith("visit:198.51.100.9:2026-11-29", "1", expect.anything());
    expect(kv.incr).not.toHaveBeenCalled();
    expect(res.body).toEqual({ visits: 42, monthlyVisits: 7 });
  });

  it("falls back to x-real-ip", async () => {
    kv.set.mockResolvedValue(null);
    await callGet({ "x-real-ip": "192.0.2.1" });
    expect(kv.set).toHaveBeenCalledWith("visit:192.0.2.1:2026-11-29", "1", expect.anything());
  });

  it("uses a random anonymous id when no IP header is present", async () => {
    kv.set.mockResolvedValue("OK");

    await callGet();
    await callGet();

    const [first, second] = kv.set.mock.calls.map((call) => call[0] as string);
    expect(first).toMatch(/^visit:anon-[0-9a-f-]{36}:2026-11-29$/);
    expect(second).not.toBe(first);
  });

  it("returns zero totals when the store has no counters yet", async () => {
    kv.set.mockResolvedValue(null);
    kv.get.mockResolvedValue(null);

    const res = await callGet({ "x-real-ip": "192.0.2.2" });

    expect(res).toEqual({ status: 200, body: { visits: 0, monthlyVisits: 0 } });
  });

  it("returns 500 with zero totals when the store fails", async () => {
    kv.set.mockRejectedValue(new Error("KV down"));
    const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});

    const res = await callGet({ "x-real-ip": "192.0.2.3" });

    expect(res).toEqual({ status: 500, body: { visits: 0, monthlyVisits: 0 } });
    errorSpy.mockRestore();
  });
});
