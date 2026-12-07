/* ============================================================
   알아볼괘 - 남편 육아 만렙 테스트 (dad-level)
   돌 전 아기(0~12개월) 기준 체크 20문항. 문항마다 "가능 / 불가능" 둘 중 하나를 고릅니다.
   가능 1점, 최고 20점. 점수 구간으로 다섯 단계가 나옵니다.
   문항 순서를 바꾸지 마세요. 결과 화면이 '불가능을 고른 문항 번호'를 주소(x=)에 담아 다시 보여 줍니다.
   ※ 재미로 보는 테스트이며 좋은 부모를 가르는 기준이 아닙니다.
   ============================================================ */
const DADLEVEL_QUESTIONS = [
  "아기 목욕을 혼자 시킬 수 있다",
  "기저귀를 새지 않게 갈 수 있다",
  "분유를 타거나 유축 모유를 데워서 먹일 수 있다",
  "수유 후에 트림을 시킬 수 있다",
  "아기를 안아서 재울 수 있다",
  "새벽에 아기가 울면 혼자 달랠 수 있다",
  "젖병을 씻고 소독할 수 있다",
  "아기 손톱을 깎을 수 있다",
  "아기 옷을 혼자 갈아입힐 수 있다",
  "아기띠를 혼자 메고 아기를 안을 수 있다",
  "유모차를 접고 펼 수 있다",
  "카시트에 아기를 태우고 벨트를 채울 수 있다",
  "외출용 기저귀 가방을 혼자 쌀 수 있다",
  "아기 체온을 잴 수 있다",
  "지금 쓰는 기저귀 사이즈를 말할 수 있다",
  "다음 예방접종 날짜를 말할 수 있다",
  "아기 빨래를 따로 돌릴 수 있다",
  "아기가 왜 우는지 대충 구분할 수 있다",
  "아내 없이 3시간 동안 혼자 아기를 볼 수 있다",
  "아내 없이 하루 종일 혼자 아기를 볼 수 있다"
];

const DADLEVEL_MAX_SCORE = 20;

const DADLEVEL_RESULTS = [
  { id: 1, min: 0, max: 4, emoji: "🐣", title: "육아 뉴비", subtitle: "이제 막 튜토리얼을 시작한 입문자", color: "#64748B" },
  { id: 2, min: 5, max: 9, emoji: "🧸", title: "든든한 조수", subtitle: "시키면 잘하는 믿음직한 보조", color: "#F59E0B" },
  { id: 3, min: 10, max: 14, emoji: "🍼", title: "실전 육아러", subtitle: "혼자서도 반나절은 거뜬한 사람", color: "#16A34A" },
  { id: 4, min: 15, max: 18, emoji: "🦸", title: "육아 고수", subtitle: "말하지 않아도 먼저 움직이는 사람", color: "#2450D8" },
  { id: 5, min: 19, max: 20, emoji: "👑", title: "육아 만렙", subtitle: "아빠 품에서 제일 잘 자는 경지", color: "#C9381F" }
];

function getDadLevelResult(score) {
  return DADLEVEL_RESULTS.find((r) => score >= r.min && score <= r.max) || DADLEVEL_RESULTS[DADLEVEL_RESULTS.length - 1];
}
function getDadLevelById(id) {
  return DADLEVEL_RESULTS.find((r) => r.id === Number(id));
}
/* 점수를 1~99 레벨 숫자로 바꿉니다 */
function dadLevelNumber(score) {
  return Math.max(1, Math.min(99, Math.round((score / DADLEVEL_MAX_SCORE) * 99)));
}
