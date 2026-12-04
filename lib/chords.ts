// frets / fingers 순서: 6번 줄 → 1번 줄. frets: -1 뮤트(X), 0 개방(O), n 프렛.
// fingers: 1 검지, 2 중지, 3 약지, 4 새끼, 0 없음.
export type Chord = {
  name: string;
  label: string;
  frets: number[];
  fingers: number[];
  barre?: { fret: number; finger: 1; from: number; to: number };
  week?: string;
  tip: string;
};

export const CHORDS: Chord[] = [
  { name: "Em", label: "이마이너", frets: [0, 2, 2, 0, 0, 0], fingers: [0, 2, 3, 0, 0, 0], week: "1주", tip: "5번줄 2프렛 중지, 4번줄 2프렛 약지. 6줄 모두 치는 가장 쉬운 코드예요." },
  { name: "E", label: "이", frets: [0, 2, 2, 1, 0, 0], fingers: [0, 2, 3, 1, 0, 0], week: "2주", tip: "Em에서 3번줄 1프렛(검지)만 더하면 돼요. 검지를 세워 2번줄을 건드리지 않게." },
  { name: "Am", label: "에이마이너", frets: [-1, 0, 2, 2, 1, 0], fingers: [0, 0, 2, 3, 1, 0], week: "1주", tip: "E 모양을 한 줄씩 아래로 내린 모양. 6번줄은 엄지로 살짝 건드려 뮤트하거나 치지 않아요." },
  { name: "A", label: "에이", frets: [-1, 0, 2, 2, 2, 0], fingers: [0, 0, 1, 2, 3, 0], week: "2주", tip: "4·3·2번줄 2프렛을 나란히. 칸이 좁으니 손끝을 최대한 세워요." },
  { name: "C", label: "씨", frets: [-1, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0], week: "1주", tip: "Am에서 약지만 5번줄 3프렛으로 옮기면 바로 전환돼요." },
  { name: "G", label: "지", frets: [3, 2, 0, 0, 0, 3], fingers: [3, 2, 0, 0, 0, 4], week: "1주", tip: "약지·중지·새끼로 잡아야 G↔C 전환이 빨라져요." },
  { name: "D", label: "디", frets: [-1, -1, 0, 2, 3, 2], fingers: [0, 0, 0, 1, 3, 2], week: "2주", tip: "역삼각형 모양. 6·5번줄은 치지 않고 4번줄부터 아래 4줄만 쳐요." },
  { name: "Dm", label: "디마이너", frets: [-1, -1, 0, 2, 3, 1], fingers: [0, 0, 0, 2, 3, 1], week: "2주", tip: "D에서 1번줄만 1프렛으로 낮춘 모양. 4번줄부터 4줄만 쳐요." },
];

export const SEVENTH_CHORDS: Chord[] = [
  { name: "G7", label: "지세븐", frets: [3, 2, 0, 0, 0, 1], fingers: [3, 2, 0, 0, 0, 1], tip: "6번줄 3프렛 약지, 5번줄 2프렛 중지, 1번줄 1프렛 검지." },
  { name: "C7", label: "씨세븐", frets: [-1, 3, 2, 3, 1, 0], fingers: [0, 3, 2, 4, 1, 0], tip: "C에서 새끼로 3번줄 3프렛만 더하면 돼요. 6번줄은 치지 않아요." },
  { name: "D7", label: "디세븐", frets: [-1, -1, 0, 2, 1, 2], fingers: [0, 0, 0, 2, 1, 3], tip: "3번줄 2프렛 중지, 2번줄 1프렛 검지, 1번줄 2프렛 약지. 6·5번줄은 치지 않아요." },
  { name: "A7", label: "에이세븐", frets: [-1, 0, 2, 0, 2, 0], fingers: [0, 0, 2, 0, 3, 0], tip: "4번줄 2프렛 중지, 2번줄 2프렛 약지. 6번줄은 치지 않아요." },
  { name: "E7", label: "이세븐", frets: [0, 2, 0, 1, 0, 0], fingers: [0, 2, 0, 1, 0, 0], tip: "5번줄 2프렛 중지, 3번줄 1프렛 검지. 6줄 모두 쳐요." },
];

export const EASY_CHORDS: Chord[] = [
  { name: "쉬운 G7", label: "검지 하나로", frets: [-1, -1, 0, 0, 0, 1], fingers: [0, 0, 0, 0, 0, 1], tip: "검지로 1번줄 1프렛만 누르고 4~1번줄만 쳐요." },
  { name: "쉬운 C", label: "검지 하나로", frets: [-1, -1, -1, 0, 1, 0], fingers: [0, 0, 0, 0, 1, 0], tip: "검지로 2번줄 1프렛만 누르고 3~1번줄만 쳐요." },
  { name: "쉬운 G", label: "약지 하나로", frets: [-1, -1, 0, 0, 0, 3], fingers: [0, 0, 0, 0, 0, 3], tip: "약지로 1번줄 3프렛만 누르고 4~1번줄만 쳐요." },
  { name: "쉬운 Em", label: "두 손가락", frets: [0, 2, 2, 0, 0, 0], fingers: [0, 2, 3, 0, 0, 0], tip: "5번줄과 4번줄 2프렛을 누르고 전체 줄을 쳐요." },
];

export type FirstSong = {
  title: string;
  chords: string[];
};

export const FIRST_SONGS: FirstSong[] = [
  { title: "곰 세 마리", chords: ["C", "G7"] },
  { title: "나비야", chords: ["C", "G7"] },
  { title: "학교종이 땡땡땡", chords: ["C", "G7"] },
  { title: "작은 별", chords: ["C", "F", "G7"] },
  { title: "예수 사랑하심은", chords: ["G", "C", "D"] },
];

export const BARRE_CHORDS: Chord[] = [
  {
    name: "F",
    label: "에프 (6번줄 루트 바레)",
    frets: [1, 3, 3, 2, 1, 1],
    fingers: [1, 3, 4, 2, 1, 1],
    barre: { fret: 1, finger: 1, from: 6, to: 1 },
    week: "4주",
    tip: "검지로 1프렛 6줄을 막대처럼 누르고, 나머지로 E 모양을 잡아요. 검지의 말랑한 바닥이 아니라 엄지 쪽 단단한 옆면이 쇠막대 바로 뒤에 닿게.",
  },
  {
    name: "Bm",
    label: "비마이너 (5번줄 루트 바레)",
    frets: [-1, 2, 4, 4, 3, 2],
    fingers: [0, 1, 3, 4, 2, 1],
    barre: { fret: 2, finger: 1, from: 5, to: 1 },
    week: "5주",
    tip: "검지로 2프렛 1~5번줄을 누르고 나머지로 Am 모양을 잡아요. 6번줄은 검지 끝으로 뮤트. 같은 모양을 옮기면 Cm(3프렛), C#m(4프렛)이 돼요.",
  },
];
