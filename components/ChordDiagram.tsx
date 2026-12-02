import type { Chord } from "@/lib/chords";

const W = 120;
const H = 150;
const LEFT = 22;
const RIGHT = 12;
const TOP = 34;
const ROWS = 5;
const GAP_X = (W - LEFT - RIGHT) / 5;
const GAP_Y = 20;

const sx = (stringNo: number) => LEFT + (6 - stringNo) * GAP_X; // 6번줄이 왼쪽
const fy = (fret: number) => TOP + (fret - 0.5) * GAP_Y;

export function ChordDiagram({ chord }: { chord: Chord }) {
  const desc = `${chord.name} 코드 운지: 6번줄부터 ${chord.frets.map((f) => (f < 0 ? "X" : f === 0 ? "O" : `${f}프렛`)).join(", ")}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={desc} className="mx-auto w-full max-w-[140px]">
      <title>{desc}</title>
      <rect x={LEFT} y={TOP} width={W - LEFT - RIGHT} height={ROWS * GAP_Y} className="fret-board" fill="#f0e3cc" />
      {/* 너트 */}
      <line x1={LEFT - 1} x2={W - RIGHT + 1} y1={TOP} y2={TOP} stroke="#241c16" strokeWidth={4} />
      {/* 프렛 */}
      {Array.from({ length: ROWS }, (_, i) => (
        <line key={i} x1={LEFT} x2={W - RIGHT} y1={TOP + (i + 1) * GAP_Y} y2={TOP + (i + 1) * GAP_Y} stroke="#8a7c6c" strokeWidth={1} />
      ))}
      {/* 줄 */}
      {[6, 5, 4, 3, 2, 1].map((s) => (
        <line key={s} x1={sx(s)} x2={sx(s)} y1={TOP} y2={TOP + ROWS * GAP_Y} stroke="#6e6258" strokeWidth={s >= 4 ? 1.8 : 1.1} />
      ))}
      {/* 프렛 번호 */}
      {[1, 2, 3, 4, 5].map((n) => (
        <text key={n} x={LEFT - 8} y={fy(n) + 3} fontSize={8} textAnchor="middle" fill="#6e6258">
          {n}
        </text>
      ))}
      {/* 바레 */}
      {chord.barre ? (
        <rect
          x={sx(chord.barre.from) - 6}
          y={fy(chord.barre.fret) - 6}
          width={sx(chord.barre.to) - sx(chord.barre.from) + 12}
          height={12}
          rx={6}
          fill="#a34732"
          opacity={0.9}
        />
      ) : null}
      {/* 개방/뮤트 표시와 손가락 */}
      {chord.frets.map((f, i) => {
        const s = 6 - i;
        const x = sx(s);
        if (f < 0)
          return (
            <text key={s} x={x} y={TOP - 12} fontSize={11} textAnchor="middle" fill="#7d3324" fontWeight={700}>
              ×
            </text>
          );
        if (f === 0) return <circle key={s} cx={x} cy={TOP - 14} r={3.6} fill="none" stroke="#2f4a3c" strokeWidth={1.4} />;
        const isBarreStr = chord.barre && f === chord.barre.fret && s <= chord.barre.from && s >= chord.barre.to && chord.fingers[i] === 1;
        if (isBarreStr && s !== chord.barre!.from && s !== chord.barre!.to) return null;
        return (
          <g key={s}>
            <circle cx={x} cy={fy(f)} r={7} fill="#a34732" />
            <text x={x} y={fy(f) + 3.5} fontSize={9} textAnchor="middle" fill="#fff" fontWeight={700}>
              {chord.fingers[i] || ""}
            </text>
          </g>
        );
      })}
      {/* 줄 번호 */}
      {[6, 5, 4, 3, 2, 1].map((s) => (
        <text key={s} x={sx(s)} y={H - 4} fontSize={8} textAnchor="middle" fill="#6e6258">
          {s}
        </text>
      ))}
    </svg>
  );
}
