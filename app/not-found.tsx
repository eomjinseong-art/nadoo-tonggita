import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-24 text-center">
      <p className="text-xs tracking-[0.2em] text-terra">404</p>
      <h1 className="mt-2 font-serif text-3xl text-ink">이 줄은 소리가 안 나요</h1>
      <p className="mt-3 text-sm leading-7 text-muted">주소가 없거나 옮겨졌어요. 홈으로 돌아가 다시 튕겨 보세요.</p>
      <Link href="/" className="mt-6 inline-block text-sm text-terra underline">
        홈으로
      </Link>
    </div>
  );
}
