/* ============================================================
   나는 어떤 여행자? - 문항 및 결과 데이터
   ※ 본 콘텐츠는 재미 목적의 심리테스트이며 전문적인 진단이 아닙니다.
   tools/new-test.ps1 로 생성됨 - content/tests/travel-type.json 을 고치세요
   ============================================================ */

const TRAVELTYPE_QUESTIONS = [
  {
    text: "친구랑 부산 여행이 확정된 날 밤, 제일 먼저 하는 일은?",
    options: [
      { text: "엑셀 열고 시간 단위 일정표부터", key: "planner" },
      { text: "돼지국밥 맛집 지도에 저장부터", key: "foodie" },
    ],
  },
  {
    text: "숙소 예약 앱을 열었다. 제일 먼저 누르는 필터는?",
    options: [
      { text: "수영장, 조식 포함, 오션뷰", key: "hotel" },
      { text: "역에서 도보 5분, 낮은 가격순", key: "walker" },
    ],
  },
  {
    text: "여행지 골목에 귀여운 고양이가 누워 있다.",
    options: [
      { text: "무릎 꿇고 30장 연사", key: "camera" },
      { text: "귀엽지만 다음 일정까지 12분 남음", key: "planner" },
    ],
  },
  {
    text: "유명 빵집 웨이팅이 90분이란다.",
    options: [
      { text: "줄 선다. 이 빵 먹으러 온 거니까", key: "foodie" },
      { text: "숙소 돌아가서 룸서비스 시킴", key: "hotel" },
    ],
  },
  {
    text: "여행 이틀째 저녁, 만보기 앱을 열었다.",
    options: [
      { text: "2만 7천 보. 발바닥이 내 것이 아님", key: "walker" },
      { text: "3천 보. 노을 명당에서 두 시간 버팀", key: "camera" },
    ],
  },
  {
    text: "갑자기 비가 쏟아져 야외 일정이 날아갔다.",
    options: [
      { text: "미리 만들어 둔 우천용 플랜B를 꺼냄", key: "planner" },
      { text: "\"오히려 좋아, 파전집 가자\"", key: "foodie" },
    ],
  },
  {
    text: "여행 후 카드 명세서에서 제일 큰 금액은?",
    options: [
      { text: "1박 숙박비. 근데 침구가 진짜 최고였음", key: "hotel" },
      { text: "교통 패스와 입장권. 뽕 뽑았다", key: "walker" },
    ],
  },
  {
    text: "여행 끝나고 단톡방에 제일 먼저 올리는 건?",
    options: [
      { text: "보정 끝낸 사진 20장과 릴스 한 편", key: "camera" },
      { text: "먹은 음식 순위 TOP 5", key: "foodie" },
    ],
  },
  {
    text: "여행 둘째 날 아침, 친구가 \"오늘 뭐 할까?\"라고 묻는다.",
    options: [
      { text: "\"10시 박물관, 12시 점심. 다 짜 놨어\"", key: "planner" },
      { text: "\"체크아웃 12시니까 수영장부터 가자\"", key: "hotel" },
    ],
  },
];

const TRAVELTYPE_APPEARANCES = 4;

const TRAVELTYPE_RESULTS = [
  {
    id: "planner",
    emoji: "📋",
    title: "엑셀 설계자",
    subtitle: "출발 전에 여행이 이미 끝나 있는 타입",
    summary: "동선과 시간을 미리 짜두고 움직이는 타입이에요. 덕분에 놓치는 게 없고 헤매는 시간도 적습니다. 같이 가는 사람 입장에서는 정말 편하죠. 다만 계획에 없던 골목에서 인생 장면을 만나기도 하니, 하루에 한 칸은 비워두면 여행이 훨씬 넓어져요.",
    traits: ["동선과 예산을 미리 계산함", "헤매는 시간을 아까워함", "돌발 상황에도 대안이 준비되어 있음"],
    color: "#2563EB",
    compat: {
      best: { id: "walker", reason: "잘 짠 동선을 지치지 않고 따라와주는 최고의 짝이에요" },
      worst: { id: "hotel", reason: "\"그냥 숙소에서 쉬자\"는 말에 서로 답답해질 수 있어요" },
    },
  },
  {
    id: "foodie",
    emoji: "🍜",
    title: "맛집 순례자",
    subtitle: "여행지는 식당 사이의 이동 구간인 타입",
    summary: "여행의 목적이 분명한 타입이에요. 뭘 먹을지부터 정하고 나머지 일정을 그에 맞춥니다. 덕분에 실패하는 끼니가 거의 없고, 여행 후 제일 또렷하게 남는 기억도 맛이죠. 다만 대기 줄에 쓰는 시간이 만만치 않으니 하루에 한 곳만 '꼭'으로 정해두면 여유가 생겨요.",
    traits: ["식사 시간을 기준으로 일정을 짬", "대기 줄을 기꺼이 감수함", "여행 기억이 맛으로 정리됨"],
    color: "#EA580C",
    compat: {
      best: { id: "camera", reason: "음식 사진을 제대로 남겨주는 상대라 서로 만족도가 높아요" },
      worst: { id: "walker", reason: "쉴 새 없이 걷자는 상대와 식사 페이스가 어긋나기 쉬워요" },
    },
  },
  {
    id: "hotel",
    emoji: "🛎️",
    title: "호캉스파",
    subtitle: "숙소가 곧 목적지인 타입",
    summary: "여행을 '회복'으로 정의하는 타입이에요. 무리해서 많이 보는 것보다 좋은 공간에서 푹 쉬는 쪽을 택합니다. 사실 이게 여행 후 피로도가 가장 낮은 방식이기도 해요. 다만 함께 간 사람이 밖을 돌고 싶어 할 수 있으니, 오전은 따로 오후는 같이 같은 합의가 잘 통합니다.",
    traits: ["숙소 퀄리티에 투자함", "빡빡한 일정을 선호하지 않음", "여행 후 피로가 적은 편"],
    color: "#7C3AED",
    compat: {
      best: { id: "camera", reason: "한 곳에 오래 머무는 걸 좋아해서 속도가 잘 맞아요" },
      worst: { id: "planner", reason: "분 단위 일정이 나에겐 또 다른 노동처럼 느껴질 수 있어요" },
    },
  },
  {
    id: "walker",
    emoji: "🥾",
    title: "뚜벅이 탐험가",
    subtitle: "발바닥으로 도시를 읽는 타입",
    summary: "걷다가 우연히 만나는 장면을 가장 좋아하는 타입이에요. 지도 없이 골목으로 들어가 보는 걸 두려워하지 않습니다. 같은 도시를 가도 남들이 못 본 걸 제일 많이 보고 오죠. 다만 체력 관리가 관건이라, 중간에 앉는 시간을 일정에 넣어두면 끝까지 즐길 수 있어요.",
    traits: ["하루 이동량이 압도적", "골목과 우연한 발견을 좋아함", "택시보다 걷기를 택함"],
    color: "#15803D",
    compat: {
      best: { id: "planner", reason: "동선을 잘 짜주는 상대를 만나면 체력을 훨씬 아낄 수 있어요" },
      worst: { id: "hotel", reason: "밖으로 나가려는 나와 쉬려는 상대가 자주 부딪혀요" },
    },
  },
  {
    id: "camera",
    emoji: "📷",
    title: "사진 수집가",
    subtitle: "기록으로 여행을 완성하는 타입",
    summary: "좋은 장면을 놓치지 않고 담아두는 타입이에요. 여행이 끝난 뒤에도 사진을 정리하며 한 번 더 여행합니다. 덕분에 일행 모두가 인생 사진을 건져 가죠. 다만 렌즈 너머로만 보다 보면 정작 그 순간의 공기를 놓칠 수 있으니, 한 곳에서는 카메라를 내려놓고 그냥 보세요.",
    traits: ["좋은 장면을 놓치지 않음", "한 장소에 오래 머무는 편", "일행의 인생 사진을 책임짐"],
    color: "#DB2777",
    compat: {
      best: { id: "foodie", reason: "찍을 거리가 확실한 코스라 서로 원하는 걸 다 얻어요" },
      worst: { id: "planner", reason: "\"사진 그만 찍고 가자\"는 말에 아쉬움이 쌓일 수 있어요" },
    },
  },
];

function getTravelTypeById(id) {
  return TRAVELTYPE_RESULTS.find((r) => r.id === id);
}

function tallyToTravelTypeResult(tally) {
  // [2026-12-07] 문항을 9개로 줄이면서 유형마다 보기에 나오는 횟수가 달라졌어요(3~4번).
  //   그래서 득표 수가 아니라 "나온 횟수 중 몇 번 골랐나"로 견줍니다. tally 값도 4번 기준으로 맞춰 두어
  //   문제 화면이 계산하는 "이 유형이 나온 정도(%)"가 100%까지 올바르게 나옵니다.
  const order = ["planner", "foodie", "hotel", "walker", "camera"];
  const appear = {};
  TRAVELTYPE_QUESTIONS.forEach((q) => q.options.forEach((o) => { appear[o.key] = (appear[o.key] || 0) + 1; }));
  order.forEach((key) => { tally[key] = ((tally[key] || 0) * TRAVELTYPE_APPEARANCES) / (appear[key] || TRAVELTYPE_APPEARANCES); });
  let bestCount = -1;
  order.forEach((key) => { bestCount = Math.max(bestCount, tally[key]); });
  const tied = order.filter((key) => Math.abs(tally[key] - bestCount) < 1e-9);
  // 동점이면 답 모양에 따라 골고루 하나를 정합니다. 같은 답이면 늘 같은 결과예요.
  let mix = 7;
  order.forEach((key, i) => { mix = (mix * 31 + Math.round(tally[key] * 3) * (i + 3)) % 9973; });
  return getTravelTypeById(tied[mix % tied.length]);
}

/* 결과 화면에 덧붙는 내용 (quiz-plus.js 가 "일상에서 이런 순간에 티가 나요" 카드로 그려요)
   m: 일상 장면 3가지 · t: 건네는 한마디. 결과 id 를 그대로 열쇠로 씁니다. */
window.QP_MORE = {
  "planner": {"m": ["출발 전에 맛집, 동선, 예산이 표로 정리돼 있음", "일정이 5분만 밀려도 다음 계획이 떠오름", "일행이 \"너만 믿는다\"고 함"], "t": "덕분에 다들 편하게 여행해요. 하루에 두 시간쯤은 '아무것도 안 정한 시간'으로 비워 두면 더 기억에 남아요."},
  "foodie": {"m": ["여행지를 고르는 기준이 그 지역 음식", "지도에 저장한 곳의 9할이 식당", "관광지는 소화시키려고 걷는 구간"], "t": "먹는 기억이 가장 오래가요. 한 끼쯤은 검색 없이 발길 닿는 집에 들어가 보세요. 인생 맛집은 거기서 나와요."},
  "hotel": {"m": ["숙소 사진을 보다 여행지가 정해짐", "체크인하면 나가기가 싫어짐", "조식과 수영장이 일정의 중심"], "t": "잘 쉬는 것도 훌륭한 여행이에요. 숙소 근처 산책 30분만 더하면 그 도시의 공기까지 가져올 수 있어요."},
  "walker": {"m": ["대중교통보다 걸어서 가 보자는 쪽", "지도에 없는 골목에서 제일 신남", "하루 2만 보가 기본"], "t": "발로 읽은 도시는 오래 남아요. 편한 신발과 중간에 쉴 카페 하나만 정해 두면 끝까지 즐거워요."},
  "camera": {"m": ["같은 장소에서 구도를 바꿔 여러 장 찍음", "노을 시간에 맞춰 일정을 짬", "돌아와서 사진 정리하는 시간이 여행의 연장"], "t": "기록이 여행을 완성해요. 가끔은 카메라를 내리고 10분만 눈으로 담아 보세요. 그 장면이 제일 선명하게 남아요."}
};
