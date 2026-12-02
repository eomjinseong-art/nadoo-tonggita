import { isAuthorized, json, noStorage, unauthorized } from "@/lib/auth";
import { dateParam, logSchema, type LogRecord } from "@/lib/records";
import { delLog, getLog, listLogs, putLog, redis } from "@/lib/store";

export const dynamic = "force-dynamic";

/** GET /api/log[?date=YYYY-MM-DD] — 공개 읽기 */
export async function GET(request: Request) {
  const r = redis();
  if (!r) return noStorage();
  const date = new URL(request.url).searchParams.get("date");
  if (date) {
    const ok = dateParam.safeParse(date);
    if (!ok.success) return json({ error: "invalid_date" }, 400);
    const rec = await getLog(r, date);
    return rec ? json({ log: rec }) : json({ error: "not_found" }, 404);
  }
  const logs = await listLogs(r);
  return json({ count: logs.length, logs });
}

/** POST /api/log — 인증 필요. date 기준 upsert (보낸 필드만 덮어쓰고 나머지는 유지) */
export async function POST(request: Request) {
  if (!isAuthorized(request)) return unauthorized();
  const r = redis();
  if (!r) return noStorage();
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "invalid_json" }, 400);
  }
  const parsed = logSchema.safeParse(body);
  if (!parsed.success) return json({ error: "invalid_body", issues: parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`) }, 400);
  const prev = await getLog(r, parsed.data.date);
  const rec: LogRecord = { ...(prev ?? {}), ...parsed.data, updatedAt: new Date().toISOString() };
  await putLog(r, rec);
  return json({ ok: true, created: !prev, log: rec }, prev ? 200 : 201);
}

/** DELETE /api/log?date=YYYY-MM-DD — 인증 필요 */
export async function DELETE(request: Request) {
  if (!isAuthorized(request)) return unauthorized();
  const r = redis();
  if (!r) return noStorage();
  const ok = dateParam.safeParse(new URL(request.url).searchParams.get("date") ?? "");
  if (!ok.success) return json({ error: "invalid_date" }, 400);
  const removed = await delLog(r, ok.data);
  return removed ? json({ ok: true, deleted: ok.data }) : json({ error: "not_found" }, 404);
}
