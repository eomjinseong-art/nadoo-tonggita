"use client";

import { useEffect, useMemo, useState } from "react";
import { ROADMAP } from "@/lib/roadmap";
import type { LogRecord, WeekRecord } from "@/lib/records";

type State = { status: "loading" } | { status: "error" } | { status: "ok"; logs: LogRecord[]; weeks: WeekRecord[] };

const STRUM_NAMES: Record<string, string> = { basic8: "기본 8비트", calypso: "칼립소", gogo: "고고", slowgogo: "슬로우 고고", sixteen: "16비트", shuffle: "셔플", chop: "커팅", arp: "아르페지오" };
const strumName = (s: string) => STRUM_NAMES[s] ?? s;

const DAY = 86400000;
const dayNum = (d: string) => Math.floor(Date.parse(`${d}T00:00:00Z`) / DAY);
const fmtDate = (d: string) => {
  const [, m, dd] = d.split("-");
  const wd = ["일", "월", "화", "수", "목", "금", "토"][new Date(`${d}T00:00:00Z`).getUTCDay()];
  return `${Number(m)}/${Number(dd)} (${wd})`;
};

export function TrainingLog() {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    Promise.all([fetch("/api/log", { cache: "no-store" }), fetch("/api/week", { cache: "no-store" })])
      .then(async ([a, b]) => {
        if (!a.ok || !b.ok) throw new Error("bad");
        const logs = ((await a.json()) as { logs: LogRecord[] }).logs;
        const weeks = ((await b.json()) as { weeks: WeekRecord[] }).weeks;
        setState({ status: "ok", logs, weeks });
      })
      .catch(() => setState({ status: "error" }));
  }, []);

  if (state.status === "loading") return <p className="mt-8 text-sm text-muted">기록을 불러오는 중…</p>;
  if (state.status === "error") return <p className="mt-8 rounded-lg border border-line bg-card p-4 text-sm text-muted">기록을 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.</p>;
  return <Loaded logs={state.logs} weeks={state.weeks} />;
}

function Loaded({ logs, weeks }: { logs: LogRecord[]; weeks: WeekRecord[] }) {
  const stats = useMemo(() => {
    const first = logs[0]?.date;
    const weekOf = (d: string) => (first ? Math.floor((dayNum(d) - dayNum(first)) / 7) + 1 : 1);
    const bestChange = new Map<string, number>();
    const bestBpm = new Map<string, number>();
    let longest: { min: number; date: string } | null = null;
    const songBest = new Map<string, { progress: number; date: string }>();
    const perWeek = new Map<number, { min: number; days: number; change: number }>();
    let totalMin = 0;
    let maxChange = 0;
    for (const l of logs) {
      const w = weekOf(l.date);
      const cur = perWeek.get(w) ?? { min: 0, days: 0, change: 0 };
      cur.days += 1;
      cur.min += l.totalMin ?? 0;
      totalMin += l.totalMin ?? 0;
      if (l.totalMin && (!longest || l.totalMin > longest.min)) longest = { min: l.totalMin, date: l.date };
      for (const c of l.chordChanges ?? []) {
        if (c.count > (bestChange.get(c.pair) ?? -1)) bestChange.set(c.pair, c.count);
        cur.change = Math.max(cur.change, c.count);
        maxChange = Math.max(maxChange, c.count);
      }
      for (const s of l.strumBpm ?? []) if (s.bpm > (bestBpm.get(s.strum) ?? -1)) bestBpm.set(s.strum, s.bpm);
      for (const s of l.songs ?? []) {
        const prev = songBest.get(s.title);
        if (!prev || s.progress >= prev.progress) songBest.set(s.title, { progress: s.progress, date: l.date });
      }
      perWeek.set(w, cur);
    }
    const lastWeek = logs.length ? weekOf(logs[logs.length - 1].date) : 0;
    return { first, bestChange, bestBpm, longest, songBest, perWeek, totalMin, maxChange, lastWeek };
  }, [logs]);

  const empty = logs.length === 0;
  const weekMap = new Map(weeks.map((w) => [w.week, w]));

  return (
    <div className="mt-6 space-y-10">
      {empty ? (
        <div className="rounded-lg border border-dashed border-terra/50 bg-card p-6 text-center">
          <p className="text-3xl" aria-hidden>
            🎸
          </p>
          <p className="mt-2 font-serif text-xl text-ink">아직 기록이 없어요</p>
          <p className="mt-2 text-sm leading-7 text-muted">
            첫 기록은 진단 테스트 뒤에 올라와요. 지금 실력을 숫자로 재 두면, 8주 뒤에 얼마나 달라졌는지 눈으로 볼 수 있어요. 조금만 기다려 주세요!
          </p>
        </div>
      ) : (
        <section aria-label="요약" className="grid grid-cols-3 gap-2 text-center">
          <Stat label="연습한 날" value={`${logs.length}일`} />
          <Stat label="총 연습 시간" value={`${Math.floor(stats.totalMin / 60)}시간 ${Math.round(stats.totalMin % 60)}분`} />
          <Stat label="최근 기록" value={fmtDate(logs[logs.length - 1].date)} />
        </section>
      )}

      <section aria-labelledby="week-check">
        <h2 id="week-check" className="font-serif text-2xl text-ink">
          주차별 통과 기준
        </h2>
        <ul className="mt-3 space-y-2">
          {ROADMAP.map((w) => {
            const rec = weekMap.get(w.week);
            const auto = w.autoChange !== undefined && stats.maxChange >= w.autoChange;
            const passed = rec ? rec.passed : auto;
            return (
              <li key={w.week} className={`flex items-start gap-3 rounded-lg border p-3 ${passed ? "border-laurel/50 bg-laurel/5" : "border-line bg-card"}`}>
                <span aria-hidden className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-sm ${passed ? "border-laurel bg-laurel text-white" : "border-line text-muted"}`}>
                  {passed ? "✓" : w.week}
                </span>
                <span className="min-w-0 text-sm leading-6">
                  <span className="font-medium text-ink">
                    {w.week}주차 · {w.goal}
                  </span>
                  <span className="block text-muted">{w.pass}</span>
                  {rec?.passed && rec.passedAt ? <span className="block text-xs text-laurel">통과 {rec.passedAt}</span> : null}
                  {rec?.note ? <span className="block text-xs text-muted">메모: {rec.note}</span> : null}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="pr">
        <h2 id="pr" className="font-serif text-2xl text-ink">
          개인 최고기록 (PR)
        </h2>
        {empty ? (
          <p className="mt-3 text-sm text-muted">기록이 쌓이면 여기에 최고 기록이 표로 나와요.</p>
        ) : (
          <div className="mt-3 overflow-x-auto rounded-lg border border-line">
            <table className="w-full min-w-[320px] text-left text-sm">
              <thead className="bg-stone text-xs text-muted">
                <tr>
                  <th className="px-3 py-2 font-medium">항목</th>
                  <th className="px-3 py-2 font-medium">최고</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line bg-card">
                {[...stats.bestChange.entries()].map(([pair, n]) => (
                  <Row key={`c-${pair}`} k={`1분 코드 체인지 · ${pair}`} v={`${n}회`} />
                ))}
                {[...stats.bestBpm.entries()].map(([s, b]) => (
                  <Row key={`b-${s}`} k={`깨끗하게 친 BPM · ${strumName(s)}`} v={`${b} BPM`} />
                ))}
                {stats.longest ? <Row k="하루 최장 연습" v={`${stats.longest.min}분 (${fmtDate(stats.longest.date)})`} /> : null}
                {[...stats.songBest.entries()].map(([t, s]) => (
                  <Row key={`s-${t}`} k={`곡 진행도 · ${t}`} v={`${s.progress}%`} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section aria-labelledby="chart">
        <h2 id="chart" className="font-serif text-2xl text-ink">
          주간 그래프
        </h2>
        {empty ? (
          <p className="mt-3 text-sm text-muted">첫 주 기록이 올라오면 주차별 연습 시간과 코드 체인지 그래프가 그려져요.</p>
        ) : (
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <BarChart title="주차별 연습 시간(분)" unit="분" lastWeek={stats.lastWeek} data={(w) => stats.perWeek.get(w)?.min ?? 0} />
            <BarChart title="주차별 1분 코드 체인지 최고(회)" unit="회" lastWeek={stats.lastWeek} data={(w) => stats.perWeek.get(w)?.change ?? 0} />
          </div>
        )}
        {!empty ? <p className="mt-2 text-xs text-muted">1주차는 첫 기록일({stats.first})부터 7일씩 계산해요.</p> : null}
      </section>

      <section aria-labelledby="daily">
        <h2 id="daily" className="font-serif text-2xl text-ink">
          날짜별 연습 로그
        </h2>
        {empty ? (
          <p className="mt-3 text-sm text-muted">아직 올라온 날이 없어요. 진단 테스트가 끝나면 첫 줄이 채워져요.</p>
        ) : (
          <ol className="mt-3 space-y-3">
            {[...logs].reverse().map((l) => (
              <li key={l.date} className="rounded-lg border border-line bg-card p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-serif text-lg text-ink">{fmtDate(l.date)}</span>
                  <span className="text-xs text-muted">
                    {l.date} · {l.totalMin ?? 0}분
                  </span>
                </div>
                <dl className="mt-2 space-y-1 text-sm leading-6">
                  {l.chordChanges?.length ? <Line k="1분 체인지" v={l.chordChanges.map((c) => `${c.pair} ${c.count}회`).join(" · ")} /> : null}
                  {l.strumBpm?.length ? <Line k="깨끗한 BPM" v={l.strumBpm.map((s) => `${strumName(s.strum)} ${s.bpm}`).join(" · ")} /> : null}
                  {l.songs?.length ? <Line k="곡 진행도" v={l.songs.map((s) => `${s.title} ${s.progress}%${s.note ? ` (${s.note})` : ""}`).join(" · ")} /> : null}
                  {l.memo ? <Line k="메모" v={l.memo} /> : null}
                </dl>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}

const Stat = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-lg border border-line bg-card px-2 py-3">
    <p className="text-[11px] text-muted">{label}</p>
    <p className="mt-1 text-sm font-medium text-ink">{value}</p>
  </div>
);
const Row = ({ k, v }: { k: string; v: string }) => (
  <tr>
    <td className="px-3 py-2 text-muted">{k}</td>
    <td className="px-3 py-2 font-medium tabular-nums text-ink">{v}</td>
  </tr>
);
const Line = ({ k, v }: { k: string; v: string }) => (
  <div className="flex gap-2">
    <dt className="w-20 shrink-0 text-muted">{k}</dt>
    <dd className="min-w-0 text-ink">{v}</dd>
  </div>
);

function BarChart({ title, unit, lastWeek, data }: { title: string; unit: string; lastWeek: number; data: (w: number) => number }) {
  const n = Math.max(lastWeek, 8);
  const vals = Array.from({ length: n }, (_, i) => data(i + 1));
  const max = Math.max(...vals, 1);
  const W = 300;
  const H = 130;
  const bw = W / n;
  return (
    <figure className="rounded-lg border border-line bg-card p-3">
      <figcaption className="text-xs text-muted">{title}</figcaption>
      <svg viewBox={`0 0 ${W} ${H + 18}`} role="img" aria-label={`${title}: ${vals.map((v, i) => `${i + 1}주 ${v}${unit}`).join(", ")}`} className="mt-2 w-full">
        {vals.map((v, i) => {
          const h = (v / max) * (H - 18);
          return (
            <g key={i}>
              <rect x={i * bw + 6} y={H - h} width={bw - 12} height={Math.max(h, v ? 2 : 0)} rx={2} fill={v ? "#a34732" : "#e4d9cb"} />
              {v ? (
                <text x={i * bw + bw / 2} y={H - h - 4} fontSize={9} textAnchor="middle" fill="#241c16">
                  {v}
                </text>
              ) : null}
              <text x={i * bw + bw / 2} y={H + 13} fontSize={9} textAnchor="middle" fill="#6e6258">
                {i + 1}주
              </text>
            </g>
          );
        })}
        <line x1={0} x2={W} y1={H} y2={H} stroke="#8a7c6c" />
      </svg>
    </figure>
  );
}
