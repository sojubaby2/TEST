/* ============================================================
   알아볼괘 - 나의 무드 컬러 테스트 (mood-color)
   9문항, 보기 2개. 유형마다 3~4번씩 나옵니다. (life-genre 와 같은 방식)
   ============================================================ */
const MOODCOLOR_QUESTIONS = [
  { text: "새로운 일을 맡았다",
    options: [{ text: "일단 시작하고 하면서 고친다", key: "red" }, { text: "자료부터 모으고 순서를 정한다", key: "blue" }] },
  { text: "모임에서 내 자리는?",
    options: [{ text: "웃음소리가 제일 큰 가운데 자리", key: "yellow" }, { text: "다들 편하게 기대는 구석 자리", key: "green" }] },
  { text: "쉬는 날 아침에 눈을 떴다",
    options: [{ text: "어젯밤 떠오른 생각을 메모장에 적는다", key: "purple" }, { text: "\"오늘 뭐 하지?\" 벌써 나갈 준비를 한다", key: "red" }] },
  { text: "친구가 고민을 털어놓는다",
    options: [{ text: "상황을 정리해서 해결책을 같이 찾는다", key: "blue" }, { text: "\"맛있는 거 먹으러 가자!\" 기분부터 바꿔 준다", key: "yellow" }] },
  { text: "혼자만의 시간이 생기면?",
    options: [{ text: "산책하거나 화분에 물을 준다", key: "green" }, { text: "음악을 틀고 그림, 글, 상상에 빠진다", key: "purple" }] },
  { text: "게임에서 졌을 때 나는?",
    options: [{ text: "\"한 판 더!\" 이길 때까지 한다", key: "red" }, { text: "진 것도 웃겨서 깔깔 웃는다", key: "yellow" }] },
  { text: "의견이 갈릴 때 나는?",
    options: [{ text: "근거를 들어 차분하게 설명한다", key: "blue" }, { text: "양쪽 말을 듣고 중간 지점을 찾는다", key: "green" }] },
  { text: "내 방 분위기는?",
    options: [{ text: "밝은 조명에 알록달록한 소품", key: "yellow" }, { text: "남들은 잘 모르는 내 취향으로 가득", key: "purple" }] },
  { text: "일정이 갑자기 취소됐다",
    options: [{ text: "잘됐다, 오늘은 천천히 쉬자", key: "green" }, { text: "그 시간에 할 다른 일을 바로 찾는다", key: "red" }] }
];

const MOODCOLOR_APPEARANCES = 4;

const MOODCOLOR_RESULTS = [
  {
    id: "red",
    emoji: "❤️",
    title: "레드",
    subtitle: "먼저 움직이는 뜨거운 추진력",
    summary: "당신은 생각이 떠오르면 몸이 먼저 나가요. 하고 싶은 건 해야 하고, 시작한 건 끝을 봐야 직성이 풀리죠. 당신이 있으면 멈춰 있던 일이 굴러가요. 다만 속도가 빠른 만큼 주변이 따라오는지 돌아보는 걸 잊을 때가 있어요.",
    traits: ["\"일단 해 보자\"가 입버릇", "지는 걸 싫어하고 승부에 진심", "화도 빨리 나지만 풀리는 것도 빠름"],
    color: "#C9381F",
    compat: {
      best: { id: "blue", reason: "블루가 방향을 잡아 주면 내 추진력이 헛돌지 않아요" },
      worst: { id: "green", reason: "나는 당장 하고 싶은데 상대는 천천히 가자고 해서 답답해요" },
    },
  },
  {
    id: "blue",
    emoji: "💙",
    title: "블루",
    subtitle: "차분하게 믿음을 주는 사람",
    summary: "당신은 쉽게 흔들리지 않아요. 일이 생기면 먼저 상황을 정리하고, 근거를 따져서 답을 찾죠. 말수는 적어도 한 말은 지키니까 사람들이 믿고 맡겨요. 다만 감정을 잘 드러내지 않아서 \"무슨 생각 하는지 모르겠다\"는 말을 듣기도 해요.",
    traits: ["급할수록 목소리가 낮아짐", "약속과 마감을 잘 지킴", "고민 상담을 하면 해결책부터 떠오름"],
    color: "#2450D8",
    compat: {
      best: { id: "yellow", reason: "옐로의 밝음이 내 진지함을 풀어 주고, 나는 옐로를 잡아 줘요" },
      worst: { id: "red", reason: "상대가 따져 보기도 전에 뛰어들어서 뒷수습이 내 몫이 돼요" },
    },
  },
  {
    id: "yellow",
    emoji: "💛",
    title: "옐로",
    subtitle: "있는 것만으로 환해지는 사람",
    summary: "당신이 들어오면 자리가 밝아져요. 잘 웃고, 리액션이 크고, 작은 일에서도 재미를 찾아내죠. 사람들은 당신과 있으면 기분이 좋아진다고 말해요. 다만 늘 밝아야 한다는 생각에 힘든 날에도 웃고 있을 때가 있어요.",
    traits: ["웃음소리로 어디 있는지 알 수 있음", "처음 본 사람에게도 먼저 말을 검", "심각한 분위기를 오래 못 견딤"],
    color: "#F59E0B",
    compat: {
      best: { id: "blue", reason: "블루 옆에서는 밝지 않아도 괜찮다는 걸 알게 돼요" },
      worst: { id: "purple", reason: "내가 다가가도 상대가 혼자 있고 싶어 해서 머쓱해져요" },
    },
  },
  {
    id: "green",
    emoji: "💚",
    title: "그린",
    subtitle: "옆에 있으면 편안해지는 사람",
    summary: "당신 곁에서는 다들 긴장을 풀어요. 서두르지 않고, 남의 말을 끝까지 듣고, 다툼이 나면 가운데에서 풀어 주죠. 튀지 않아도 없으면 허전한 사람이에요. 다만 평화를 지키려고 내 의견을 삼키는 일이 잦아요.",
    traits: ["다투는 걸 싫어해서 중재를 맡게 됨", "느긋해서 재촉받는 걸 힘들어함", "자연, 산책, 조용한 곳을 좋아함"],
    color: "#16A34A",
    compat: {
      best: { id: "purple", reason: "퍼플의 독특한 세계를 내가 편하게 들어 주고, 퍼플은 내게 새로운 걸 보여 줘요" },
      worst: { id: "red", reason: "상대의 빠른 속도에 맞추다 보면 금방 지쳐요" },
    },
  },
  {
    id: "purple",
    emoji: "💜",
    title: "퍼플",
    subtitle: "나만의 세계가 뚜렷한 사람",
    summary: "당신은 남들과 다른 데를 봐요. 혼자 있는 시간에 생각이 자라고, 취향과 상상이 뚜렷하죠. 남들이 가는 길보다 내가 끌리는 길을 택해요. 다만 그 세계를 설명하기 귀찮아서 \"너는 독특해\"라는 말로 대화가 끝날 때가 많아요.",
    traits: ["혼자 있는 시간이 꼭 필요함", "남들이 모르는 취미나 취향이 있음", "엉뚱한 질문을 잘 던짐"],
    color: "#7C3AED",
    compat: {
      best: { id: "green", reason: "그린은 내 이야기를 이상하다고 하지 않고 끝까지 들어 줘요" },
      worst: { id: "yellow", reason: "상대가 자꾸 같이 놀자고 하면 혼자만의 시간이 모자라요" },
    },
  }
];

function getMoodColorById(id) {
  return MOODCOLOR_RESULTS.find((r) => r.id === id);
}

/* 동점이면 답 모양에 따라 골고루 하나를 정합니다. 같은 답이면 늘 같은 결과예요. */
function tallyToMoodColorResult(tally) {
  // [2026-12-07] 문항을 9개로 줄이면서 유형마다 보기에 나오는 횟수가 달라졌어요(3~4번).
  //   그래서 득표 수가 아니라 "나온 횟수 중 몇 번 골랐나"로 견줍니다. tally 값도 4번 기준으로 맞춰 두어
  //   문제 화면이 계산하는 "이 유형이 나온 정도(%)"가 100%까지 올바르게 나옵니다.
  const order = ["red", "blue", "yellow", "green", "purple"];
  const appear = {};
  MOODCOLOR_QUESTIONS.forEach((q) => q.options.forEach((o) => { appear[o.key] = (appear[o.key] || 0) + 1; }));
  order.forEach((key) => { tally[key] = ((tally[key] || 0) * MOODCOLOR_APPEARANCES) / (appear[key] || MOODCOLOR_APPEARANCES); });
  let bestCount = -1;
  order.forEach((key) => { bestCount = Math.max(bestCount, tally[key]); });
  const tied = order.filter((key) => Math.abs(tally[key] - bestCount) < 1e-9);
  // 동점이면 답 모양에 따라 골고루 하나를 정합니다. 같은 답이면 늘 같은 결과예요.
  let mix = 7;
  order.forEach((key, i) => { mix = (mix * 31 + Math.round(tally[key] * 3) * (i + 3)) % 9973; });
  return getMoodColorById(tied[mix % tied.length]);
}

/* 결과 화면에 덧붙는 내용 (quiz-plus.js 가 카드로 그려요) */
window.QP_MORE = {
  "red": {"m": ["엘리베이터를 기다리다 계단으로 올라감", "게임에서 지면 \"한 판 더\"를 외침", "결정을 미루는 사람을 보면 속이 탐"], "t": "당신의 불씨 덕분에 시작된 일이 많아요. 가끔은 속도를 늦춰서 옆 사람 얼굴도 봐 주세요."},
  "blue": {"m": ["계획이 틀어져도 표정이 잘 안 변함", "친구들이 중요한 결정을 앞두고 연락함", "감동적인 영화를 보고도 \"괜찮았어\"라고 말함"], "t": "당신이 있어서 주변이 안심해요. 오늘은 정리하지 않은 마음을 그대로 말해 봐도 좋아요."},
  "yellow": {"m": ["사진마다 제일 크게 웃고 있음", "어색한 침묵이 흐르면 먼저 농담을 던짐", "집에 혼자 있으면 갑자기 조용해짐"], "t": "당신 덕분에 웃은 사람이 많아요. 웃지 않는 날의 당신도 사람들은 좋아해요."},
  "green": {"m": ["양쪽 친구에게 각각 하소연을 들음", "\"아무 데나 좋아, 천천히 가자\"를 자주 말함", "쉬는 날 아무것도 안 하는 걸 잘함"], "t": "당신 곁에서 쉬어 간 사람이 많아요. 오늘은 당신이 기대어 쉴 곳도 하나 찾아보세요."},
  "purple": {"m": ["\"그런 생각을 어떻게 했어?\"라는 말을 들음", "약속이 없는 주말이 가장 알참", "좋아하는 걸 설명하다가 \"아니야, 됐어\" 하고 멈춤"], "t": "당신의 세계는 충분히 멋져요. 문을 조금만 열어 두면 반가운 손님이 찾아올 거예요."}
};
