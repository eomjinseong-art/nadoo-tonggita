export function GuitarAnatomy() {
  const label = { fontSize: 11, fill: "#241c16" } as const;
  return (
    <svg viewBox="0 0 320 400" role="img" aria-label="통기타 구조: 헤드, 튜닝 페그, 너트, 넥, 프렛, 사운드홀, 브릿지, 바디" className="mx-auto w-full max-w-sm">
      {/* 헤드 */}
      <rect x={140} y={8} width={40} height={64} rx={8} fill="#7d3324" />
      {[22, 40, 58].map((y) => (
        <g key={y}>
          <circle cx={130} cy={y} r={5} fill="#e4d9cb" stroke="#6e6258" />
          <circle cx={190} cy={y} r={5} fill="#e4d9cb" stroke="#6e6258" />
        </g>
      ))}
      {/* 넥 */}
      <rect x={145} y={72} width={30} height={150} fill="#c9a36b" />
      <rect x={143} y={70} width={34} height={4} fill="#f3eee6" stroke="#6e6258" strokeWidth={0.5} />
      {[96, 118, 138, 156, 172, 186, 198].map((y) => (
        <line key={y} x1={145} x2={175} y1={y} y2={y} stroke="#8a7c6c" strokeWidth={1.4} />
      ))}
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <line key={i} x1={145 + (i - 0.5) * 5} x2={145 + (i - 0.5) * 5} y1={72} y2={290} stroke="#6e6258" strokeWidth={i >= 4 ? 0.6 : 1.2} opacity={0.8} />
      ))}
      {/* 바디 */}
      <path d="M145 214 C100 214 78 238 78 270 C78 292 96 300 98 318 C100 350 84 358 84 374 C84 394 120 396 160 396 C200 396 236 394 236 374 C236 358 220 350 222 318 C224 300 242 292 242 270 C242 238 220 214 175 214 Z" fill="#d9a15f" stroke="#7d3324" strokeWidth={2} />
      <circle cx={160} cy={282} r={26} fill="#241c16" />
      <circle cx={160} cy={282} r={30} fill="none" stroke="#7d3324" strokeWidth={2} />
      <rect x={128} y={340} width={64} height={10} rx={3} fill="#5a3a22" />
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <circle key={i} cx={134 + (i - 1) * 10.4} cy={345} r={1.6} fill="#f3eee6" />
      ))}
      {/* 설명선 */}
      <g {...label}>
        <text x={4} y={26} {...label}>튜닝 페그</text>
        <line x1={62} x2={124} y1={24} y2={22} stroke="#a34732" />
        <text x={206} y={40} {...label}>헤드</text>
        <text x={206} y={78} {...label}>너트</text>
        <line x1={204} x2={178} y1={75} y2={72} stroke="#a34732" />
        <text x={206} y={150} {...label}>프렛 (쇠막대)</text>
        <line x1={204} x2={176} y1={147} y2={146} stroke="#a34732" />
        <text x={206} y={192} {...label}>넥 (지판)</text>
        <line x1={204} x2={176} y1={189} y2={190} stroke="#a34732" />
        <text x={248} y={270} {...label}>바디</text>
        <text x={4} y={285} {...label}>사운드홀</text>
        <line x1={58} x2={128} y1={282} y2={282} stroke="#a34732" />
        <text x={4} y={346} {...label}>브릿지</text>
        <line x1={46} x2={126} y1={343} y2={345} stroke="#a34732" />
      </g>
    </svg>
  );
}
