import { PageHead } from "@/components/PageHead";
import { CoupangCard } from "@/components/CoupangCard";
import { TrainingLog } from "@/components/TrainingLog";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/log", "트레이닝 기록", "나두통기타 8주 트레이닝 기록: 날짜별 연습 로그, 1분 코드 체인지, 주법별 BPM, 곡 진행도, 주차별 통과 기준, 개인 최고기록.");

export default function LogPage() {
  return (
    <div>
      <PageHead eyebrow="Training Log" title="트레이닝 기록" lead="8주 동안 매일 연습한 내용을 숫자로 남겨요. 누구나 볼 수 있는 읽기 전용 기록이에요. 시간, 1분 코드 체인지 횟수, 주법별 BPM, 곡 진행도를 적어요." />
      <CoupangCard kind="metronome" className="mb-0 mt-6" />
      <TrainingLog />
    </div>
  );
}
