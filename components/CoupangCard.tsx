import { COUPANG_DISCLOSURE, COUPANG_URL } from "@/lib/site";

type Props = { emoji: string; title: string; copy: string; cta: string };

export const ADS: Record<string, Props> = {
  guitar: { emoji: "🎸", title: "입문용 통기타", copy: "첫 기타는 비싼 것보다 줄 높이가 낮고 튜닝이 잘 유지되는 것으로. 손가락 아픈 건 기타 탓이 아닐 때도 있지만요.", cta: "쿠팡에서 입문 통기타 보기" },
  tuner: { emoji: "🎛️", title: "클립 튜너", copy: "귀로 맞춘 튜닝은 용기, 튜너로 맞춘 튜닝은 실력입니다. 헤드에 꽂고 반짝이는 초록불만 보세요.", cta: "쿠팡에서 튜너 보기" },
  capo: { emoji: "🪝", title: "카포", copy: "키가 안 맞는 노래는 카포 한 번으로 해결. 손가락은 그대로, 목소리만 편해집니다.", cta: "쿠팡에서 카포 보기" },
  pick: { emoji: "🔺", title: "피크 세트", copy: "피크는 반드시 사라집니다. 소파 틈, 주머니 속, 어딘가로요. 넉넉히 사 두는 게 이득.", cta: "쿠팡에서 기타 피크 보기" },
  metronome: { emoji: "⏱️", title: "메트로놈", copy: "박자는 내 마음대로가 아니라 메트로놈 마음대로입니다. 8주 로드맵의 진짜 동반자.", cta: "쿠팡에서 메트로놈 보기" },
  stand: { emoji: "🧍", title: "기타 스탠드", copy: "눈에 보이는 곳에 세워 둔 기타가 매일 연습하게 만듭니다. 침대 밑 기타는 먼지를 연습합니다.", cta: "쿠팡에서 기타 스탠드 보기" },
  strings: { emoji: "🧵", title: "기타 줄", copy: "줄을 갈면 새 기타 같은 소리가 납니다. 2~3개월에 한 번이면 충분합니다.", cta: "쿠팡에서 기타 줄 보기" },
};

export function CoupangCard({ kind, className = "" }: { kind: keyof typeof ADS | string; className?: string }) {
  const ad = ADS[kind] ?? ADS.guitar;
  return (
    <aside aria-label="광고" className={`my-8 ${className}`}>
      <a
        href={COUPANG_URL}
        target="_blank"
        rel="sponsored noopener noreferrer nofollow"
        className="group flex items-start gap-3 rounded-lg border border-line bg-card p-4 transition-colors hover:border-terra"
      >
        <span aria-hidden className="text-3xl leading-none">
          {ad.emoji}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            <span className="rounded-sm border border-line px-1.5 py-0.5 text-[10px] tracking-wider text-muted">광고</span>
            <span className="font-serif text-base text-ink group-hover:text-terra">{ad.title}</span>
          </span>
          <span className="mt-1.5 block text-sm leading-6 text-muted">{ad.copy}</span>
          <span className="mt-2 block text-sm font-medium text-terra">{ad.cta} →</span>
        </span>
      </a>
      <p className="mt-2 text-[11px] leading-5 text-muted">{COUPANG_DISCLOSURE}</p>
    </aside>
  );
}
