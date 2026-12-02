import type { Arpeggio, Strum } from "@/lib/strums";

const ARROW: Record<string, string> = { D: "↓", U: "↑", d: "↓", u: "↑", X: "✕", "-": "" };
const LABEL: Record<string, string> = { D: "다운", U: "업", d: "허공 다운", u: "허공 업", X: "커팅", "-": "쉼" };

export function StrumGrid({ strum }: { strum: Strum }) {
  const text = strum.slots.map((s, i) => `${strum.counts[i]} ${LABEL[s]}`).join(", ");
  return (
    <div className="overflow-x-auto" role="img" aria-label={`${strum.name}: ${text}`}>
      <div className="inline-flex min-w-full gap-1">
        {strum.slots.map((s, i) => {
          const beat = /^[1-4]$/.test(strum.counts[i]);
          const air = s === "d" || s === "u";
          return (
            <div key={i} className="flex w-8 shrink-0 flex-col items-center sm:flex-1">
              <span className={`text-[11px] ${beat ? "font-bold text-terra" : "text-muted"}`}>{strum.counts[i]}</span>
              <span
                className={`mt-1 flex h-9 w-full items-center justify-center rounded border text-lg ${
                  s === "-" ? "border-dashed border-line text-line" : air ? "border-line bg-stone/60 text-muted/60" : s === "X" ? "border-dusk bg-dusk/10 text-dusk" : "border-terra/50 bg-terra/10 text-terra-deep"
                }`}
              >
                {ARROW[s]}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ArpeggioGrid({ arp }: { arp: Arpeggio }) {
  const n = arp.slots.length;
  const CW = 34;
  const RH = 22;
  const LW = 44;
  const rows = [1, 2, 3, 4, 5, 6]; // 위쪽이 1번줄(얇은 줄), TAB 방향 반대로 두지 않고 기타를 마주 본 모습
  const rowOf = (slot: string | number) => (slot === "R" ? 5 : slot === "B" ? 4 : (slot as number));
  const width = LW + n * CW;
  const height = 24 + rows.length * RH;
  return (
    <div className="overflow-x-auto">
      <svg viewBox={`0 0 ${width} ${height}`} width={width} role="img" aria-label={`${arp.name}: ${arp.slots.map((s) => (s === "R" ? "근음" : s === "B" ? "대체 베이스" : `${s}번줄`)).join(", ")}`} className="max-w-none">
        {rows.map((r, i) => (
          <g key={r}>
            <line x1={LW - 6} x2={width - 4} y1={24 + i * RH + RH / 2} y2={24 + i * RH + RH / 2} stroke="#8a7c6c" strokeWidth={r >= 4 ? 1.8 : 1} />
            <text x={LW - 12} y={24 + i * RH + RH / 2 + 3} fontSize={10} textAnchor="end" fill="#6e6258">
              {r}번
            </text>
          </g>
        ))}
        {arp.slots.map((s, i) => {
          const cx = LW + i * CW + CW / 2;
          const cy = 24 + (rowOf(s) - 1) * RH + RH / 2;
          const bass = s === "R" || s === "B";
          return (
            <g key={i}>
              <text x={cx} y={14} fontSize={11} textAnchor="middle" fill={/^[1-4]$/.test(arp.counts[i]) ? "#a34732" : "#6e6258"} fontWeight={/^[1-4]$/.test(arp.counts[i]) ? 700 : 400}>
                {arp.counts[i]}
              </text>
              <circle cx={cx} cy={cy} r={9} fill={bass ? "#2f4a3c" : "#a34732"} />
              <text x={cx} y={cy + 3.5} fontSize={10} textAnchor="middle" fill="#fff" fontWeight={700}>
                {s === "R" ? "근" : s === "B" ? "베" : s}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
