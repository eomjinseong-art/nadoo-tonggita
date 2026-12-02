import Link from "next/link";
import { CoupangCard } from "@/components/CoupangCard";
import { BRAND_LINE, NAV, SITE_NAME } from "@/lib/site";

export function Footer({ adKind = "pick" }: { adKind?: string }) {
  return (
    <footer className="mt-16 border-t border-line bg-stone/80">
      <div className="mx-auto max-w-4xl px-4">
        <CoupangCard kind={adKind} />
      </div>
      <div className="mx-auto max-w-4xl px-4 pb-10 text-sm leading-6 text-muted">
        <p className="font-serif text-base text-ink">{SITE_NAME}</p>
        <p className="mt-1 text-xs tracking-wide text-terra">{BRAND_LINE}</p>
        <p className="mt-3 max-w-2xl text-xs">
          곡 이름과 코드 진행만 적었고 가사와 악보는 싣지 않았습니다. 곡 제목과 상표는 각 권리자의 것이며, 곡마다 키와 변형이 다르니 연주 전 원곡을 확인하세요. 통증이 있으면 연습을 멈추고 쉬세요.
        </p>
        <nav className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs">
          <Link href="/" className="underline decoration-line underline-offset-4 hover:text-terra">
            홈
          </Link>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="underline decoration-line underline-offset-4 hover:text-terra">
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
