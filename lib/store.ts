import { Redis } from "@upstash/redis";
import type { LogRecord, WeekRecord } from "@/lib/records";

const LOGS = "nadoo-tonggita:logs";
const WEEKS = "nadoo-tonggita:weeks";

let client: Redis | null = null;

export function redis(): Redis | null {
  if (client) return client;
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  client = new Redis({ url, token });
  return client;
}

function parse<T>(raw: unknown): T {
  return (typeof raw === "string" ? JSON.parse(raw) : raw) as T;
}

export async function listLogs(r: Redis): Promise<LogRecord[]> {
  const all = (await r.hgetall<Record<string, unknown>>(LOGS)) ?? {};
  return Object.values(all)
    .map((v) => parse<LogRecord>(v))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export async function getLog(r: Redis, date: string): Promise<LogRecord | null> {
  const raw = await r.hget<unknown>(LOGS, date);
  return raw == null ? null : parse<LogRecord>(raw);
}

export async function putLog(r: Redis, rec: LogRecord) {
  await r.hset(LOGS, { [rec.date]: JSON.stringify(rec) });
}

export async function delLog(r: Redis, date: string): Promise<boolean> {
  return (await r.hdel(LOGS, date)) > 0;
}

export async function listWeeks(r: Redis): Promise<WeekRecord[]> {
  const all = (await r.hgetall<Record<string, unknown>>(WEEKS)) ?? {};
  return Object.values(all)
    .map((v) => parse<WeekRecord>(v))
    .sort((a, b) => a.week - b.week);
}

export async function putWeek(r: Redis, rec: WeekRecord) {
  await r.hset(WEEKS, { [String(rec.week)]: JSON.stringify(rec) });
}

export async function delWeek(r: Redis, week: number): Promise<boolean> {
  return (await r.hdel(WEEKS, String(week))) > 0;
}
