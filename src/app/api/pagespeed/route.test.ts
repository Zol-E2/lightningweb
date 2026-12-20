import { NextRequest } from "next/server";
import { beforeEach, expect, test, vi } from "vitest";
import { GET } from "./route";

// Stands in for Cloudflare's rate limiter; no test may reach Google.
const limit = vi.hoisted(() => vi.fn());
const fetchMock = vi.fn();
vi.mock("@opennextjs/cloudflare", () => ({
  getCloudflareContext: () => ({ env: { PAGESPEED_LIMITER: { limit } } }),
}));

beforeEach(() => {
  limit.mockReset().mockResolvedValue({ success: true });
  fetchMock.mockReset().mockRejectedValue(new Error("no network in tests"));
  vi.stubGlobal("fetch", fetchMock);
});

const check = async (query: string) => {
  const res = await GET(
    new NextRequest(`http://localhost/api/pagespeed${query}`, {
      headers: { "cf-connecting-ip": "192.0.2.1" },
    }),
  );
  return { status: res.status, body: await res.json() };
};

test.each(["", "?url=", "?url=localhost", "?url=not%20a%20site.hu"])(
  'missing or wrong address ("%s"): 400',
  async (query) => {
    expect(await check(query)).toEqual({
      status: 400,
      body: { error: "bad_url" },
    });
    expect(fetchMock).not.toHaveBeenCalled();
  },
);

test("over the limit: 429, and Google is not asked", async () => {
  limit.mockResolvedValue({ success: false });
  expect(await check("?url=example.com")).toEqual({
    status: 429,
    body: { error: "busy" },
  });
  expect(limit).toHaveBeenCalledWith({ key: "192.0.2.1" });
  expect(fetchMock).not.toHaveBeenCalled();
});

test("Google doesn't finish in time: 504", async () => {
  fetchMock.mockRejectedValue(new DOMException("too slow", "TimeoutError"));
  expect(await check("?url=example.com")).toEqual({
    status: 504,
    body: { error: "timeout" },
  });
});

test("Google's measurement becomes simple scores", async () => {
  fetchMock.mockResolvedValue(
    Response.json({
      lighthouseResult: {
        finalDisplayedUrl: "https://example.com/",
        categories: {
          performance: { score: 0.57 },
          accessibility: { score: 0.77 },
          seo: { score: 0.83 },
        },
        audits: { "largest-contentful-paint": { numericValue: 1275.6 } },
      },
    }),
  );
  expect(await check("?url=https://www.example.com/contact")).toEqual({
    status: 200,
    body: { perf: 57, mob: 77, seo: 83, sec: true, lcp: 1276, frames: [] },
  });
  const asked = new URL(String(fetchMock.mock.calls[0][0]));
  expect(asked.searchParams.get("url")).toBe("https://example.com");
});
