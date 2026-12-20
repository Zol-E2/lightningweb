import { beforeEach, expect, test, vi } from "vitest";
import { POST } from "./route";

// Stands in for Cloudflare's rate limiter; no test may reach the network.
const limit = vi.hoisted(() => vi.fn());
const fetchMock = vi.fn();
vi.mock("@opennextjs/cloudflare", () => ({
  getCloudflareContext: () => ({ env: { CONTACT_LIMITER: { limit } } }),
}));

beforeEach(() => {
  limit.mockReset().mockResolvedValue({ success: true });
  fetchMock.mockReset().mockRejectedValue(new Error("no network in tests"));
  vi.stubGlobal("fetch", fetchMock);
});

const send = async (body: unknown) => {
  const res = await POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "cf-connecting-ip": "192.0.2.1" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
  return { status: res.status, body: await res.json() };
};

test.each([
  ["everything", {}],
  ["the name", { email: "anna@example.com" }],
  ["both email and phone", { name: "Anna" }],
  ["anything but spaces", { name: "  ", phone: "  " }],
])("missing %s: 400", async (_, body) => {
  expect(await send(body)).toEqual({
    status: 400,
    body: { error: "missing_fields" },
  });
  expect(fetchMock).not.toHaveBeenCalled();
});

test("malformed email address: 400", async () => {
  expect(await send({ name: "Anna", email: "anna@example" })).toEqual({
    status: 400,
    body: { error: "bad_email" },
  });
});

test("body that isn't JSON: 400", async () => {
  expect(await send("name=Anna")).toEqual({
    status: 400,
    body: { error: "bad_request" },
  });
});

test("honeypot filled in: looks like success, but nothing is sent", async () => {
  const bot = { name: "Bot", email: "bot@example.com", website: "spam.example" };
  expect(await send(bot)).toEqual({ status: 200, body: { ok: true } });
  expect(fetchMock).not.toHaveBeenCalled();
});

test("over the limit: 429, counted by IP address", async () => {
  limit.mockResolvedValue({ success: false });
  expect(await send({ name: "Anna", phone: "1" })).toEqual({
    status: 429,
    body: { error: "rate_limited" },
  });
  expect(limit).toHaveBeenCalledWith({ key: "192.0.2.1" });
  expect(fetchMock).not.toHaveBeenCalled();
});
