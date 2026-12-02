import { z } from "zod";

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "date는 YYYY-MM-DD 형식").refine((v) => !Number.isNaN(Date.parse(`${v}T00:00:00Z`)), "존재하지 않는 날짜");

export const logSchema = z.object({
  date,
  totalMin: z.number().min(0).max(1440).optional(),
  chordChanges: z.array(z.object({ pair: z.string().min(1).max(20), count: z.number().int().min(0).max(300) })).max(20).optional(),
  strumBpm: z.array(z.object({ strum: z.string().min(1).max(30), bpm: z.number().min(20).max(300) })).max(20).optional(),
  songs: z.array(z.object({ title: z.string().min(1).max(80), progress: z.number().min(0).max(100), note: z.string().max(200).optional() })).max(20).optional(),
  memo: z.string().max(2000).optional(),
});
export type LogRecord = z.infer<typeof logSchema> & { updatedAt: string };

export const weekSchema = z.object({
  week: z.number().int().min(1).max(8),
  passed: z.boolean(),
  passedAt: date.optional(),
  note: z.string().max(500).optional(),
});
export type WeekRecord = z.infer<typeof weekSchema>;

export const dateParam = date;
