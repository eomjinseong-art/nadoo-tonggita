import { CoupangCard } from "@/components/CoupangCard";
import { H2, PageHead } from "@/components/PageHead";
import { ArpeggioGrid, StrumGrid } from "@/components/StrumGrid";
import { ARPEGGIOS, EIGHT_BEATS, OTHER_STRUMS } from "@/lib/strums";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/strumming", "기타 주법: 8비트·16비트·셔플·커팅·아르페지오", "통기타 스트로크 패턴 정리. 8비트 4종(기본·칼립소·고고·슬로우 고고), 16비트, 셔플, 커팅, 아르페지오 패턴을 그림으로 보여줘요.");

export default function Strumming() {
  return (
    <div>
      <PageHead eyebrow="Strumming" title="주법" lead="오른손의 리듬이 곡의 분위기를 정해요. 한 마디(4박)를 1 & 2 & 3 & 4 & 로 세고, ↓ 는 다운(위→아래), ↑ 는 업(아래→위)이에요. 흐리게 표시한 화살표는 줄을 치지 않고 손만 움직이는 허공 스트로크예요." />

      <div className="mt-4 flex flex-wrap gap-3 rounded-lg border border-line bg-card p-3 text-xs text-muted">
        <span><b className="text-terra-deep">↓ ↑</b> 줄을 침</span>
        <span><b className="text-muted/60">↓ ↑</b> 허공(손만 왕복)</span>
        <span><b className="text-dusk">✕</b> 커팅(치고 바로 막기)</span>
        <span><b className="text-terra">1 2 3 4</b> 박</span>
      </div>

      <H2 id="eight">8비트 스트로크 4종</H2>
      <div className="mt-4 space-y-4">
        {EIGHT_BEATS.map((s) => (
          <article key={s.id} className="rounded-lg border border-line bg-card p-4">
            <h3 className="font-serif text-lg text-ink">{s.name}</h3>
            <div className="mt-3">
              <StrumGrid strum={s} />
            </div>
            <p className="mt-3 text-sm leading-6 text-ink">{s.note}</p>
            <p className="mt-1 text-sm leading-6 text-muted">{s.use}</p>
          </article>
        ))}
      </div>
      <p className="mt-3 text-sm leading-7 text-muted">
        오른손은 시계추처럼 멈추지 않고 계속 흔들고, 쳐야 하는 박자에서만 줄을 건드려요. 처음엔 왼손으로 줄을 가볍게 덮어 소리를 죽인 채 오른손 리듬만 연습하면 훨씬 빨리 익혀요.
      </p>

      <CoupangCard kind="capo" />

      <H2 id="more">16비트 · 셔플 · 커팅</H2>
      <div className="mt-4 space-y-4">
        {OTHER_STRUMS.map((s) => (
          <article key={s.id} className="rounded-lg border border-line bg-card p-4">
            <h3 className="font-serif text-lg text-ink">{s.name}</h3>
            <div className="mt-3">
              <StrumGrid strum={s} />
            </div>
            <p className="mt-3 text-sm leading-6 text-ink">{s.note}</p>
            <p className="mt-1 text-sm leading-6 text-muted">{s.use}</p>
          </article>
        ))}
      </div>

      <H2 id="arpeggio">아르페지오 패턴</H2>
      <p className="mt-3 text-sm leading-7 text-muted">
        피크 없이 손가락으로 한 줄씩 뜯는 발라드 주법이에요. <b className="text-ink">엄지는 4·5·6번줄(근음·베이스), 검지는 3번줄, 중지는 2번줄, 약지는 1번줄</b>을 맡아요. 그림은 C 코드 기준이고, 초록 동그라미(근)가 근음, 빨강 숫자가 줄 번호예요. 코드가 바뀌면 근음 줄(C는 5번, G는 6번, D는 4번)만 바꿔 같은 패턴을 써요.
      </p>
      <div className="mt-4 space-y-4">
        {ARPEGGIOS.map((a) => (
          <article key={a.id} className="rounded-lg border border-line bg-card p-4">
            <h3 className="font-serif text-lg text-ink">{a.name}</h3>
            <div className="mt-3">
              <ArpeggioGrid arp={a} />
            </div>
            <p className="mt-3 text-sm leading-6 text-muted">{a.note}</p>
          </article>
        ))}
      </div>
      <p className="mt-6 rounded-lg border border-line bg-card p-4 text-sm leading-7 text-muted">
        다음 단계: <a href="/practice" className="text-terra underline">60분 루틴과 8주 로드맵</a>에서 언제 무엇을 연습하는지 확인해요.
      </p>
    </div>
  );
}
