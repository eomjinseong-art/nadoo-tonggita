import { CoupangCard } from "@/components/CoupangCard";
import { H2, PageHead } from "@/components/PageHead";
import { ROADMAP, ROUTINE } from "@/lib/roadmap";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/practice", "실전 연습: 60분 루틴·8주 로드맵·CCM 코드 진행", "하루 60분 기타 연습 루틴, 8주 로드맵, 찬양(CCM) 입문곡에 많이 쓰이는 코드 진행(G-D-Em-C, C-G-Am-F 등)을 곡명과 진행 위주로 정리했어요.");

const PROGRESSIONS = [
  {
    prog: "G – D – Em – C",
    label: "G 키 · I–V–vi–IV",
    desc: "찬양에서 가장 많이 만나는 4코드. 오픈 코드 4개만으로 되고, 3주 차 ‘머니 코드 진행’이 바로 이거예요.",
    songs: ["How Great Is Our God", "10,000 Reasons (Bless the Lord)", "Our God", "Goodness of God", "Mighty to Save"],
  },
  {
    prog: "C – G – Am – F",
    label: "C 키 · I–V–vi–IV",
    desc: "같은 진행을 C 키로 옮긴 것. F 바레코드 연습(4주 차)에 딱 맞아요. 약식 F로 먼저 시작해도 돼요.",
    songs: ["How Great Is Our God (C 키 편곡)"],
  },
  {
    prog: "D – A – Bm – G",
    label: "D 키 · I–V–vi–IV",
    desc: "Bm 바레코드가 들어가는 진행(5주 차). 코드 모양은 달라도 느낌은 위와 같아요.",
    songs: ["Oceans (Where Feet May Fail)", "What a Beautiful Name"],
  },
  {
    prog: "Em – C – G – D",
    label: "G 키 · vi–IV–I–V",
    desc: "G-D-Em-C의 순서만 바꾼 진행. 어두운 곳에서 시작해 밝게 열리는 느낌이라 후렴과 브릿지에 자주 쓰여요.",
    songs: ["Our God (후렴·브릿지)", "House of the Lord"],
  },
  {
    prog: "G – C – D",
    label: "G 키 · I–IV–V",
    desc: "가장 단순한 3코드. 찬양과 포크의 기본이라 코드 전환 첫 연습곡으로 좋아요.",
    songs: ["Shout to the Lord", "Give Thanks", "Lord I Lift Your Name on High"],
  },
  {
    prog: "Am – F – C – G",
    label: "C 키 · vi–IV–I–V",
    desc: "C-G-Am-F를 돌려서 시작한 진행. 발라드와 서정적인 찬양에 어울려요.",
    songs: ["Reckless Love"],
  },
];

export default function Practice() {
  return (
    <div>
      <PageHead eyebrow="Practice" title="실전 연습" lead="기타 실력은 ‘틀린 자세로 곡 전체를 반복’하는 게 아니라 ‘60분을 4블록으로 쪼개 근육 기억을 자동화’할 때 늘어요. 하루 1시간, 8주면 총 56시간이에요." />

      <H2 id="routine">하루 60분 루틴 (모든 주차 공통)</H2>
      <ol className="mt-4 space-y-3">
        {ROUTINE.map((r, i) => (
          <li key={r.range} className="flex gap-3 rounded-lg border border-line bg-card p-4">
            <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-terra bg-stone font-serif text-sm text-terra">
              {i + 1}
            </span>
            <div className="min-w-0 text-sm leading-6">
              <p className="font-medium text-ink">
                {r.range} <span className="text-muted">({r.min}분)</span> · {r.title}
              </p>
              <p className="mt-1 text-muted">{r.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-3 flex h-3 overflow-hidden rounded-full border border-line" aria-hidden>
        {ROUTINE.map((r, i) => (
          <span key={r.range} style={{ flex: r.min }} className={["bg-terra/70", "bg-laurel/70", "bg-dusk/60", "bg-terra-deep/70"][i]} />
        ))}
      </div>

      <CoupangCard kind="metronome" />

      <H2 id="roadmap">8주 로드맵</H2>
      <ol className="mt-4 space-y-3">
        {ROADMAP.map((w) => (
          <li key={w.week} className="rounded-lg border border-line bg-card p-4">
            <p className="text-xs tracking-[0.14em] text-terra">{w.week}주 차</p>
            <p className="font-serif text-lg text-ink">{w.goal}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-muted">
              {w.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
            <p className="mt-2 rounded bg-stone/70 px-2 py-1.5 text-sm text-ink">
              <b className="text-terra">통과 기준</b> · {w.pass}
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-sm text-muted">
        진행 상황은 <a href="/log" className="text-terra underline">트레이닝 기록</a>에서 확인할 수 있어요.
      </p>

      <H2 id="ccm">CCM 입문곡에 많이 쓰이는 코드 진행</H2>
      <p className="mt-3 text-sm leading-7 text-muted">
        찬양(CCM)은 같은 4코드 진행이 곡마다 돌아가는 경우가 많아서 입문에 좋아요. 아래는 <b className="text-ink">곡 이름과 대표 진행만</b> 적었어요(가사·악보는 싣지 않아요). 곡마다 키·카포·경과코드가 다르니 실제로 칠 때는 원곡의 키를 확인하세요.
      </p>
      <ul className="mt-4 space-y-3">
        {PROGRESSIONS.map((p) => (
          <li key={p.prog} className="rounded-lg border border-line bg-card p-4">
            <div className="flex flex-wrap items-baseline gap-x-3">
              <span className="font-serif text-xl text-terra">{p.prog}</span>
              <span className="text-xs text-muted">{p.label}</span>
            </div>
            <p className="mt-1 text-sm leading-6 text-muted">{p.desc}</p>
            <p className="mt-2 text-xs leading-6 text-muted">
              <b className="text-ink">예시 곡:</b> {p.songs.join(" · ")}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-4 rounded-lg border border-line bg-card p-4 text-sm leading-7 text-muted">
        <b className="text-ink">추천 순서:</b> 1~2주 차엔 G-C-D(Em 추가)로 전환 연습 → 3주 차 G-D-Em-C → 4주 차 C-G-Am-F(F 바레) → 5주 차 D-A-Bm-G(Bm 바레). 8주 차에 정할 두 곡도 이 진행 안에서 고르면 부담이 적어요.
      </p>
    </div>
  );
}
