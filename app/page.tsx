import Link from "next/link";
import { CoupangCard } from "@/components/CoupangCard";
import { BRAND_LINE, SITE_NAME } from "@/lib/site";

const CARDS = [
  { href: "/basics", en: "Basics", title: "기초", desc: "기타 구조·튜닝·자세·피크 잡기·줄과 손가락 번호 읽기." },
  { href: "/chords", en: "Chords", title: "코드", desc: "오픈 코드 8개와 F·Bm 바레코드. 운지 그림으로 한눈에." },
  { href: "/strumming", en: "Strumming", title: "주법", desc: "8비트 4종, 16비트·셔플, 커팅, 아르페지오 패턴." },
  { href: "/practice", en: "Practice", title: "실전 연습", desc: "하루 60분 루틴, 8주 로드맵, CCM 입문 코드 진행." },
  { href: "/log", en: "Log", title: "트레이닝 기록", desc: "날짜별 연습 로그, 주차별 통과 기준, 최고기록, 주간 그래프." },
] as const;

export default function Home() {
  return (
    <div className="pt-8">
      <p className="text-xs tracking-[0.2em] text-terra">{BRAND_LINE}</p>
      <h1 className="mt-2 font-serif text-4xl leading-tight text-ink">{SITE_NAME}</h1>
      <p className="mt-3 text-base leading-8 text-muted">
        기타를 처음 잡은 날부터 노래를 한 곡 끝까지 칠 수 있는 날까지. 하루 60분, 8주 동안 무엇을 어떤 순서로 하면 되는지 한곳에 정리했어요. 특히 찬양(CCM) 반주를 치고 싶은 분을 위해 입문곡에 많이 쓰이는 코드 진행도 담았어요.
      </p>
      <div className="mt-5 flex flex-wrap gap-2 text-xs">
        {["하루 60분", "8주 로드맵", "오픈코드 8 + 바레 2", "운지 그림", "연습 기록 공개"].map((t) => (
          <span key={t} className="rounded-full border border-line bg-card px-3 py-1 text-muted">
            {t}
          </span>
        ))}
      </div>

      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {CARDS.map((c) => (
          <li key={c.href}>
            <Link href={c.href} className="block h-full rounded-lg border border-line bg-card p-4 transition-colors hover:border-terra">
              <span className="text-[11px] tracking-[0.14em] text-terra">{c.en}</span>
              <span className="mt-1 block font-serif text-xl text-ink">{c.title}</span>
              <span className="mt-1 block text-sm leading-6 text-muted">{c.desc}</span>
            </Link>
          </li>
        ))}
      </ul>

      <CoupangCard kind="guitar" />

      <section className="rounded-lg border border-line bg-card p-5">
        <h2 className="font-serif text-xl text-ink">이렇게 시작하세요</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7 text-muted">
          <li>
            <Link href="/basics" className="text-terra underline">
              기초
            </Link>
            에서 튜닝하는 법과 앉는 자세부터 맞춰요.
          </li>
          <li>
            <Link href="/chords" className="text-terra underline">
              코드
            </Link>
            는 Em·Am·C·G 네 개만 먼저. 소리가 깨끗한지 줄을 하나씩 확인해요.
          </li>
          <li>
            <Link href="/practice" className="text-terra underline">
              60분 루틴
            </Link>
            대로 매일 같은 순서로 연습해요. 틀린 자세로 한 곡을 반복하는 것보다 훨씬 빨라요.
          </li>
          <li>
            <Link href="/log" className="text-terra underline">
              기록
            </Link>
            에 숫자로 남기면 8주 뒤 달라진 모습이 보여요.
          </li>
        </ol>
      </section>
    </div>
  );
}
