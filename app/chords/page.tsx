import { ChordDiagram } from "@/components/ChordDiagram";
import { CoupangCard } from "@/components/CoupangCard";
import { H2, PageHead } from "@/components/PageHead";
import { BARRE_CHORDS, CHORDS, EASY_CHORDS, FIRST_SONGS, SEVENTH_CHORDS, type Chord } from "@/lib/chords";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/chords",
  "기타 코드: 오픈코드 8개 + 7th + 쉬운 코드 + F·Bm 바레코드",
  "통기타 필수 오픈코드 8개(Em, E, Am, A, C, G, D, Dm), 7th 코드, 아이·왕초보용 쉬운 코드, F·Bm 바레코드 운지 그림과 코드 전환 가속 공식을 정리했어요.",
);

const sym = (f: number) => (f < 0 ? "X" : f === 0 ? "O" : String(f));

function Card({ c }: { c: Chord }) {
  return (
    <li className="rounded-lg border border-line bg-card p-3">
      <div className="flex items-baseline justify-between">
        <span className="font-serif text-2xl text-terra">{c.name}</span>
        {c.week ? <span className="text-[11px] text-muted">{c.week} 차</span> : null}
      </div>
      <p className="text-[11px] text-muted">{c.label}</p>
      <ChordDiagram chord={c} />
      <p className="mt-1 text-center font-mono text-xs tracking-wider text-ink">{c.frets.map(sym).join(" ")}</p>
      <p className="mt-2 text-xs leading-5 text-muted">{c.tip}</p>
    </li>
  );
}

export default function Chords() {
  return (
    <div>
      <PageHead eyebrow="Chords" title="코드" lead="필수 오픈 코드 8개와 바레코드 2개면 대중가요와 찬양의 대부분을 칠 수 있어요. 그림의 왼쪽이 6번줄(굵은 줄), 동그라미 안 숫자는 손가락 번호(1 검지, 2 중지, 3 약지, 4 새끼)예요." />

      <div className="mt-4 rounded-lg border border-line bg-card p-4 text-xs leading-6 text-muted">
        <b className="text-ink">읽는 법:</b> <span className="text-laurel">○</span> 개방현(누르지 않고 소리 냄) · <span className="text-terra-deep">×</span> 뮤트(치지 않음) · 숫자는 프렛. 아래 숫자 줄은 6번줄 → 1번줄 순서예요.
      </div>

      <H2 id="open">오픈 코드 8개 (1~3주 차)</H2>
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {CHORDS.map((c) => (
          <Card key={c.name} c={c} />
        ))}
      </ul>
      <p className="mt-4 text-sm leading-7 text-muted">
        먼저 <b className="text-ink">Em, Am, C, G</b> 네 개로 시작해요. 한 줄씩 튕겨 보며 버징(지지직)이나 죽은 줄이 없는지 확인하고, 손가락을 프렛 쇠막대 바로 뒤에 붙이면 절반의 힘으로도 맑은 소리가 나요.
      </p>

      <H2 id="easy">아이·왕초보용 쉬운 코드</H2>
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {EASY_CHORDS.map((c) => (
          <Card key={c.name} c={c} />
        ))}
      </ul>
      <p className="mt-4 text-sm leading-7 text-muted">손가락 하나로도 소리가 나니, 정식 코드를 잡기 전에 이 모양부터 익혀 보세요. 안 치는 줄(×)은 피크가 닿지 않게 조심해요.</p>

      <H2 id="seventh">7th 코드</H2>
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {SEVENTH_CHORDS.map((c) => (
          <Card key={c.name} c={c} />
        ))}
      </ul>
      <p className="mt-4 text-sm leading-7 text-muted">7th 코드는 다음 코드(예: G7에서 C)로 넘어가려는 긴장감을 만든다.</p>

      <CoupangCard kind="tuner" />

      <H2 id="barre">바레코드 2개 (4~5주 차)</H2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {BARRE_CHORDS.map((c) => (
          <Card key={c.name} c={c} />
        ))}
      </ul>
      <p className="mt-3 text-sm leading-7 text-muted">
        F는 E 코드 모양을 한 프렛 위로 옮기고 검지로 막은 것, Bm은 Am 모양을 두 프렛 위로 옮기고 검지로 막은 것이에요. 처음엔 검지로 1·2번줄만 누르는 <b className="text-ink">약식 F</b>로 시작해 단계적으로 늘려 가요.
      </p>

      <H2 id="first-songs">아이와 함께 치는 첫 곡</H2>
      <ul className="mt-4 divide-y divide-line overflow-hidden rounded-lg border border-line bg-card">
        {FIRST_SONGS.map((song) => (
          <li key={song.title} className="flex items-baseline justify-between gap-3 px-4 py-3">
            <span className="text-sm font-medium text-ink">{song.title}</span>
            <span className="font-mono text-xs tracking-wider text-terra">{song.chords.join(", ")}</span>
          </li>
        ))}
      </ul>

      <H2 id="speed">코드 전환 속도를 2배로 만드는 공식</H2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7 text-muted">
        <li>
          <b className="text-ink">공통 손가락(앵커 핑거)은 떼지 않기.</b> Am↔C는 검지(2번줄 1프렛)와 중지(4번줄 2프렛)를 고정하고 약지만 움직여요. Am↔E는 모양을 유지한 채 한 줄씩 평행 이동해요.
        </li>
        <li>
          <b className="text-ink">저음줄 담당 손가락을 먼저 착지.</b> 스트로크는 위(6·5번줄)에서 아래로 내려오니, 약지·중지를 0.1초 먼저 짚고 피크가 내려오는 동안 검지를 착지시켜요.
        </li>
        <li>
          <b className="text-ink">1분 코드 체인지로 측정.</b> 코드 2개를 타이머 1분 동안 왕복하고 횟수를 <a href="/log" className="text-terra underline">기록</a>해요. 1주 차 목표는 25회, 3주 차 목표는 40회예요.
        </li>
      </ol>
      <div className="mt-6 grid gap-3 sm:grid-cols-3 text-sm">
        {[
          ["느린 정박이 빠른 엇박을 이긴다", "왼손이 늦어도 오른손 리듬은 멈추지 않아요. 안 되면 메트로놈을 50 BPM까지 낮춰요."],
          ["프렛 쇠막대 바로 뒤를 누른다", "칸의 정중앙이 아니라 쇠막대에 바짝 붙이면 적은 힘으로 맑게 울려요."],
          ["매일 마지막 1분을 녹화한다", "4주 차와 8주 차에 손 모양과 박자가 얼마나 좋아졌는지 객관적으로 볼 수 있어요."],
        ].map(([t, d]) => (
          <div key={t} className="rounded-lg border border-line bg-card p-3">
            <p className="font-medium text-ink">{t}</p>
            <p className="mt-1 text-xs leading-6 text-muted">{d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
