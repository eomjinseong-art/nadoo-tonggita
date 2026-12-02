import { isAuthorized, json, noStorage, unauthorized } from "@/lib/auth";
import { weekSchema } from "@/lib/records";
import { delWeek, listWeeks, putWeek, redis } from "@/lib/store";

export const dynamic = "force-dynamic";

/** GET /api/week — 공개 읽기. 주차별 통과 체크 */
export async function GET() {
  const r = redis();
  if (!r) return noStorage();
  const weeks = await listWeeks(r);
  return json({ count: weeks.length, weeks });
}

/** POST /api/week — 인증 필요. {week:1~8, passed:true, passedAt?, note?} upsert */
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
  const parsed = weekSchema.safeParse(body);
  if (!parsed.success) return json({ error: "invalid_body", issues: parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`) }, 400);
  await putWeek(r, parsed.data);
  return json({ ok: true, week: parsed.data });
}

/** DELETE /api/week?week=1 — 인증 필요 */
export async function DELETE(request: Request) {
  if (!isAuthorized(request)) return unauthorized();
  const r = redis();
  if (!r) return noStorage();
  const n = Number(new URL(request.url).searchParams.get("week"));
  if (!Number.isInteger(n) || n < 1 || n > 8) return json({ error: "invalid_week" }, 400);
  return (await delWeek(r, n)) ? json({ ok: true, deleted: n }) : json({ error: "not_found" }, 404);
}
