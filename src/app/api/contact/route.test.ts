import { afterEach, beforeEach, expect, test, vi } from "vitest";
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
  vi.stubEnv("TURNSTILE_SECRET_KEY", "test");
  vi.stubEnv("TURNSTILE_HOSTNAMES", "localhost");
  vi.stubEnv("RESEND_API_KEY", "test");
  vi.stubEnv("CONTACT_TO", "to@example.com");
  vi.stubEnv("CONTACT_FROM", "from@example.com");
});
afterEach(() => vi.unstubAllEnvs());

const anna = { name: "Anna", email: "anna@example.com", token: "token" };
/** Turnstile accepts the visitor; the rest are the answers of Resend, in order. */
const answers = (...mails: (Response | Error)[]) => {
  fetchMock.mockResolvedValueOnce(
    Response.json({ success: true, hostname: "localhost" }),
  );
  for (const m of mails)
    if (m instanceof Error) fetchMock.mockRejectedValueOnce(m);
    else fetchMock.mockResolvedValueOnce(m);
};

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
  answers();
  expect(await send(anna)).toEqual({
    status: 429,
    body: { error: "rate_limited" },
  });
  expect(limit).toHaveBeenCalledWith({ key: "192.0.2.1" });
  expect(fetchMock).toHaveBeenCalledTimes(1); // only Turnstile, no email
});

test("a mistyped address doesn't count towards the limit", async () => {
  await send({ ...anna, email: "anna@example" });
  expect(limit).not.toHaveBeenCalled();
});

test("enquiry and confirmation sent: 200", async () => {
  answers(Response.json({}), Response.json({}));
  expect(await send(anna)).toEqual({ status: 200, body: { ok: true } });
  const to = fetchMock.mock.calls.slice(1).map((c) => JSON.parse(c[1].body).to);
  expect(to).toEqual([["to@example.com"], ["anna@example.com"]]);
});

test("the enquiry arrived but the confirmation timed out: still 200", async () => {
  answers(Response.json({}), new Error("timeout"));
  expect(await send(anna)).toEqual({ status: 200, body: { ok: true } });
});

test("the enquiry timed out: 502, so the form shows its error", async () => {
  answers(new Error("timeout"));
  expect(await send(anna)).toEqual({
    status: 502,
    body: { error: "send_failed" },
  });
});
