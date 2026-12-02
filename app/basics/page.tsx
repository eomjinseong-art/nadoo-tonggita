import { CoupangCard } from "@/components/CoupangCard";
import { GuitarAnatomy } from "@/components/GuitarAnatomy";
import { H2, PageHead } from "@/components/PageHead";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/basics", "통기타 기초: 구조·튜닝·자세·피크", "통기타 입문 기초. 기타 구조, 튜닝하는 법, 앉는 자세, 피크 잡는 법, 줄 번호와 손가락 번호 읽는 법을 쉽게 정리했어요.");

const TUNING = [
  { s: 6, note: "E (미)", tip: "가장 굵은 줄" },
  { s: 5, note: "A (라)", tip: "" },
  { s: 4, note: "D (레)", tip: "" },
  { s: 3, note: "G (솔)", tip: "" },
  { s: 2, note: "B (시)", tip: "" },
  { s: 1, note: "E (미)", tip: "가장 얇은 줄" },
];

export default function Basics() {
  return (
    <div className="prose-site">
      <PageHead eyebrow="Basics" title="기초" lead="코드를 잡기 전에 기타의 이름, 튜닝, 앉는 자세, 피크 잡는 법부터 알아 두면 연습이 훨씬 편해요. 10분이면 다 읽어요." />

      <H2 id="anatomy">1. 기타 구조</H2>
      <p className="mt-3 text-sm leading-7 text-muted">이름을 알면 설명을 알아듣기 쉬워요. 왼손은 넥의 프렛 칸을 누르고, 오른손은 사운드홀 위에서 줄을 쳐요.</p>
      <div className="mt-4 rounded-lg border border-line bg-card p-4">
        <GuitarAnatomy />
      </div>
      <ul className="mt-4 space-y-1.5 text-sm leading-7 text-muted">
        <li><b className="text-ink">헤드·튜닝 페그:</b> 돌려서 줄을 팽팽하게(높은 소리), 느슨하게(낮은 소리) 만들어요.</li>
        <li><b className="text-ink">너트:</b> 줄이 시작되는 하얀 받침. 너트 바로 다음 칸이 1프렛이에요.</li>
        <li><b className="text-ink">프렛:</b> 지판을 나누는 쇠막대. 칸이 한 칸 올라갈 때마다 음이 반음씩 높아져요.</li>
        <li><b className="text-ink">사운드홀·브릿지:</b> 소리가 울리는 구멍과 줄이 고정되는 받침이에요.</li>
      </ul>

      <H2 id="numbers">2. 줄 번호와 손가락 번호 읽는 법</H2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-line bg-card p-4 text-sm leading-7">
          <p className="font-serif text-lg text-ink">줄 번호</p>
          <p className="mt-1 text-muted">기타를 안고 내려다봤을 때 <b className="text-ink">가장 아래쪽 얇은 줄이 1번</b>, 가장 위쪽 굵은 줄이 6번이에요. 코드표는 6번줄 → 1번줄 순서로 적어요.</p>
        </div>
        <div className="rounded-lg border border-line bg-card p-4 text-sm leading-7">
          <p className="font-serif text-lg text-ink">손가락 번호</p>
          <p className="mt-1 text-muted">왼손 기준 <b className="text-ink">1 검지, 2 중지, 3 약지, 4 새끼</b>. 엄지는 넥 뒤에서 받쳐요.</p>
        </div>
      </div>
      <div className="mt-3 overflow-x-auto rounded-lg border border-line">
        <table className="w-full min-w-[300px] text-left text-sm">
          <thead className="bg-stone text-xs text-muted">
            <tr>
              <th className="px-3 py-2 font-medium">기호</th>
              <th className="px-3 py-2 font-medium">뜻</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line bg-card text-muted">
            <tr><td className="px-3 py-2 font-medium text-ink">O</td><td className="px-3 py-2">개방현: 아무것도 누르지 않고 그 줄을 울려요</td></tr>
            <tr><td className="px-3 py-2 font-medium text-ink">X</td><td className="px-3 py-2">뮤트: 그 줄은 치지 않거나 소리가 안 나게 막아요</td></tr>
            <tr><td className="px-3 py-2 font-medium text-ink">숫자(프렛)</td><td className="px-3 py-2">몇 번째 칸을 누르는지. 예: <code>0 2 2 0 0 0</code> = Em (6번줄 → 1번줄)</td></tr>
          </tbody>
        </table>
      </div>

      <CoupangCard kind="guitar" />

      <H2 id="tuning">3. 튜닝</H2>
      <p className="mt-3 text-sm leading-7 text-muted">연습의 시작은 늘 튜닝이에요. 음이 틀어진 기타로 연습하면 귀가 틀린 소리에 익숙해져요. 처음엔 클립 튜너를 헤드에 꽂는 방법이 가장 쉬워요.</p>
      <div className="mt-3 overflow-x-auto rounded-lg border border-line">
        <table className="w-full min-w-[300px] text-left text-sm">
          <thead className="bg-stone text-xs text-muted">
            <tr><th className="px-3 py-2 font-medium">줄</th><th className="px-3 py-2 font-medium">음</th><th className="px-3 py-2 font-medium">참고</th></tr>
          </thead>
          <tbody className="divide-y divide-line bg-card">
            {TUNING.map((t) => (
              <tr key={t.s}><td className="px-3 py-2 font-medium text-ink">{t.s}번줄</td><td className="px-3 py-2 text-ink">{t.note}</td><td className="px-3 py-2 text-muted">{t.tip}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-7 text-muted">
        <li>튜너를 켜고 한 줄만 울려요. 바늘이 가운데, 화면이 초록이 되면 맞은 거예요.</li>
        <li>음이 낮으면 줄을 조여서(올려서) 맞춰요. <b className="text-ink">처음부터 낮은 쪽에서 올려 맞추면</b> 줄이 덜 풀려요. 높으면 한 번 확 내렸다가 다시 올려요.</li>
        <li>6번줄부터 1번줄까지 한 바퀴 돌고, 한 번 더 확인해요. 앞 줄을 조이면 다른 줄이 살짝 틀어지거든요.</li>
        <li>
          <b className="text-ink">튜너 없이 확인하는 법(5프렛 법):</b> 6번줄 5프렛 = 5번줄 개방, 5번줄 5프렛 = 4번줄 개방, 4번줄 5프렛 = 3번줄 개방, <b className="text-ink">3번줄 4프렛</b> = 2번줄 개방, 2번줄 5프렛 = 1번줄 개방. 두 소리가 같으면 맞아요.
        </li>
      </ol>

      <H2 id="posture">4. 자세</H2>
      <ul className="mt-3 space-y-2 text-sm leading-7 text-muted">
        <li><b className="text-ink">앉기:</b> 등받이 없는 의자나 의자 앞쪽에 앉아 허리를 펴요. 오른쪽 허벅지 위에 기타 바디의 움푹한 곳을 올려요.</li>
        <li><b className="text-ink">기타 각도:</b> 기타가 앞으로 쏟아지지 않게 가슴과 오른팔로 바디를 가볍게 붙잡아요. 지판을 보려고 넥을 눕히지 말고, 거의 수직에 가깝게 세워요.</li>
        <li><b className="text-ink">오른팔:</b> 팔꿈치 안쪽에 바디 윗부분을 걸쳐요. 손목은 힘을 빼고 스냅으로만 움직여요.</li>
        <li><b className="text-ink">왼손:</b> 엄지는 넥 뒤 가운데에 살짝 대고(쥐어짜지 않기), 손끝을 세워 프렛 쇠막대 바로 뒤를 눌러요. 옆 줄에 손가락 살이 닿지 않게 손가락을 둥글게.</li>
        <li><b className="text-ink">쉬는 법:</b> 손끝이 아프면 10분 연습하고 1분 쉬어도 좋아요. 굳은살은 2~3주면 생겨요. 통증이 계속되면 쉬어요.</li>
      </ul>

      <H2 id="pick">5. 피크 잡는 법</H2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7 text-muted">
        <li>엄지와 <b className="text-ink">검지 옆면</b>으로 피크를 잡아요. 검지 첫 마디 옆에 피크를 올리고 엄지로 꾹 눌러요.</li>
        <li>뾰족한 끝이 <b className="text-ink">2~3mm만</b> 보이게 해요. 많이 나오면 줄에 걸리고 소리가 거칠어져요.</li>
        <li>주먹을 쥐지 말고 나머지 손가락은 가볍게 펴 두거나 살짝 말아요.</li>
        <li>두께는 입문에는 <b className="text-ink">0.6~0.8mm</b>가 쓰기 편해요. 얇을수록 스트로크가 부드럽고, 두꺼울수록 아르페지오와 단음이 또렷해요.</li>
        <li>다운 스트로크는 6번줄에서 1번줄 쪽으로, 업 스트로크는 반대로. 피크를 줄에 비스듬히 스치듯 지나가게 해요.</li>
      </ol>
      <p className="mt-6 rounded-lg border border-line bg-card p-4 text-sm leading-7 text-muted">
        다음 단계: <a href="/chords" className="text-terra underline">코드 8개와 바레코드 운지 그림</a>으로 넘어가요.
      </p>
    </div>
  );
}
