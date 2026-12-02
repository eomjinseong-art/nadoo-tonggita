import { createHash, timingSafeEqual } from "node:crypto";

const sha = (v: string) => createHash("sha256").update(v).digest();

/** Authorization: Bearer <token> (또는 x-api-key). 환경변수 TONGGITA_API_TOKEN 과 상수 시간 비교. */
export function isAuthorized(request: Request): boolean {
  const expected = process.env.TONGGITA_API_TOKEN;
  if (!expected || expected.length < 24) return false;
  const header = request.headers.get("authorization") ?? "";
  const given = header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : (request.headers.get("x-api-key") ?? "").trim();
  if (!given) return false;
  return timingSafeEqual(sha(given), sha(expected));
}

const JSON_HEADERS = { "cache-control": "no-store" };

export function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: JSON_HEADERS });
}

export const unauthorized = () => json({ error: "unauthorized", hint: "Authorization: Bearer <token> 필요" }, 401);
export const noStorage = () => json({ error: "storage_not_configured" }, 503);
