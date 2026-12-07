/* ============================================================
   알아볼괘 - 소비 유형 테스트 (spending-type)
   9문항, 보기 2개. 유형마다 3~4번씩 나옵니다. (life-genre 와 같은 방식)
   ============================================================ */
const SPENDINGTYPE_QUESTIONS = [
  { text: "갖고 싶던 물건이 눈앞에 있다",
    options: [{ text: "최저가를 검색하고 후기부터 읽는다", key: "value" }, { text: "오늘 고생했으니까, 바로 결제한다", key: "flex" }] },
  { text: "예상 못 한 보너스가 들어왔다",
    options: [{ text: "가고 싶던 여행이나 공연을 예매한다", key: "exp" }, { text: "일단 통장에 넣고 없던 돈으로 친다", key: "saver" }] },
  { text: "친구 생일 선물을 고른다면?",
    options: [{ text: "예산을 조금 넘더라도 좋은 걸 고른다", key: "giver" }, { text: "같은 값이면 제일 실속 있는 걸 찾는다", key: "value" }] },
  { text: "스트레스가 쌓인 금요일 저녁",
    options: [{ text: "장바구니에 담아 둔 걸 결제한다", key: "flex" }, { text: "맛집을 예약하거나 어디로든 훌쩍 떠난다", key: "exp" }] },
  { text: "모임에서 계산할 시간이다",
    options: [{ text: "정확히 나눠서 각자 보낸다", key: "saver" }, { text: "\"이번엔 내가 낼게\"가 먼저 나온다", key: "giver" }] },
  { text: "10만 원이 생겼다. 더 끌리는 건?",
    options: [{ text: "오래 쓸 수 있는 좋은 물건 하나", key: "value" }, { text: "하루짜리지만 기억에 남을 체험", key: "exp" }] },
  { text: "월급날 내 모습은?",
    options: [{ text: "이번 달 나에게 줄 선물부터 고른다", key: "flex" }, { text: "저축할 돈부터 따로 떼어 놓는다", key: "saver" }] },
  { text: "연말에 돈을 쓴다면?",
    options: [{ text: "혼자라도 가 보고 싶던 곳에 간다", key: "exp" }, { text: "고마운 사람들에게 선물을 돌린다", key: "giver" }] },
  { text: "세일 문자가 왔다",
    options: [{ text: "필요한 게 없으면 열어 보지도 않는다", key: "saver" }, { text: "봐 둔 물건이 얼마나 내렸는지 확인한다", key: "value" }] }
];

const SPENDINGTYPE_APPEARANCES = 4;

const SPENDINGTYPE_RESULTS = [
  {
    id: "value",
    emoji: "🔍",
    title: "가성비 탐정",
    subtitle: "같은 값이면 더 좋은 걸 찾아내는 사람",
    summary: "당신은 사기 전에 반드시 알아봐요. 가격을 견주고, 후기를 읽고, 더 나은 선택이 없는지 확인해야 결제 버튼에 손이 가죠. 그렇게 고른 물건은 오래 잘 써요. 다만 알아보는 데 들인 시간이 아낀 돈보다 클 때가 종종 있어요.",
    traits: ["장바구니에 며칠 묵혀 두는 건 기본", "후기는 별점 낮은 것부터 읽음", "친구들이 \"이거 어디 게 좋아?\" 하고 물어봄"],
    color: "#2450D8",
    compat: {
      best: { id: "giver", reason: "큰손이 마음을 정하면 내가 제일 좋은 걸 찾아 줘요. 선물이 실속까지 챙겨요" },
      worst: { id: "flex", reason: "상대가 보자마자 결제하면 나는 옆에서 속이 타요" },
    },
  },
  {
    id: "flex",
    emoji: "✨",
    title: "기분파 플렉서",
    subtitle: "오늘의 나에게 아낌없는 사람",
    summary: "당신은 지금 이 순간의 기분을 소중히 여겨요. 고생한 날에는 스스로에게 상을 주고, 마음에 드는 건 망설이지 않죠. 그렇게 산 것들이 하루를 버티게 해 줘요. 다만 택배 상자가 쌓일 때쯤 \"내가 이걸 왜 샀더라\" 하는 순간도 와요.",
    traits: ["\"오늘 고생했으니까\"가 가장 큰 이유", "마음에 들면 색깔별로 사기도 함", "새 물건을 뜯는 순간이 제일 행복함"],
    color: "#C9381F",
    compat: {
      best: { id: "exp", reason: "수집가와 함께면 기분 내는 날이 좋은 추억으로 남아요" },
      worst: { id: "saver", reason: "내가 \"이 정도는 괜찮잖아\" 하면 상대 표정이 굳어요" },
    },
  },
  {
    id: "exp",
    emoji: "🎟️",
    title: "경험 수집가",
    subtitle: "물건보다 기억에 쓰는 사람",
    summary: "당신에게 가장 아깝지 않은 돈은 어딘가 가고, 먹고, 보는 데 쓴 돈이에요. 물건은 낡지만 그날의 기억은 남는다고 믿죠. 사진첩과 이야깃거리가 풍성한 사람이에요. 다만 돌아와서 통장을 보면 남은 게 없어 보여 잠깐 허전해요.",
    traits: ["여행과 공연 예매에는 손이 빠름", "\"이건 지금 아니면 못 해\"에 약함", "물건 욕심은 적은데 가 보고 싶은 곳은 많음"],
    color: "#16A34A",
    compat: {
      best: { id: "flex", reason: "플렉서와 함께면 망설임 없이 떠날 수 있어요" },
      worst: { id: "value", reason: "상대가 \"그 돈이면 이걸 사지\" 하면 김이 빠져요" },
    },
  },
  {
    id: "saver",
    emoji: "🏰",
    title: "통장 요새 지킴이",
    subtitle: "안 쓰고 남은 숫자가 든든한 사람",
    summary: "당신은 쓰는 기쁨보다 지키는 안정감이 더 큰 사람이에요. 꼭 필요한지 여러 번 묻고, 없어도 되면 안 사죠. 덕분에 갑자기 돈 쓸 일이 생겨도 덜 흔들려요. 다만 써도 되는 순간에도 망설이다 좋은 기회를 지나칠 때가 있어요.",
    traits: ["세일 문자에도 마음이 잘 안 움직임", "지출 내역을 꼬박꼬박 확인함", "\"있는 걸로 쓰지 뭐\"가 기본값"],
    color: "#7C3AED",
    compat: {
      best: { id: "value", reason: "탐정과는 \"꼭 필요한 것만 제대로\"라는 기준이 같아서 편해요" },
      worst: { id: "giver", reason: "상대가 선뜻 계산하면 고마우면서도 마음이 불편해요" },
    },
  },
  {
    id: "giver",
    emoji: "🎁",
    title: "남에게 쓰는 큰손",
    subtitle: "내 것보다 남의 것을 살 때 신나는 사람",
    summary: "당신의 지갑은 남을 위해 잘 열려요. 밥값을 먼저 내고, 지나가다 누가 좋아할 만한 게 보이면 사 두죠. 주변에 사람이 많은 건 그 마음 덕분이에요. 다만 내 물건을 살 때는 한참 망설이고, 가끔 통장을 보며 혼자 한숨을 쉬어요.",
    traits: ["\"이번엔 내가 낼게\"가 먼저 나옴", "선물 고르는 시간이 즐거움", "나에게 쓰는 돈은 왠지 아까움"],
    color: "#F59E0B",
    compat: {
      best: { id: "saver", reason: "지킴이가 옆에서 \"이번엔 나눠 내자\"고 말려 줘요" },
      worst: { id: "exp", reason: "나는 같이 나누고 싶은데 상대는 혼자 훌쩍 떠나 버려요" },
    },
  }
];

function getSpendingTypeById(id) {
  return SPENDINGTYPE_RESULTS.find((r) => r.id === id);
}

/* 동점이면 답 모양에 따라 골고루 하나를 정합니다. 같은 답이면 늘 같은 결과예요. */
function tallyToSpendingTypeResult(tally) {
  // [2026-12-07] 문항을 9개로 줄이면서 유형마다 보기에 나오는 횟수가 달라졌어요(3~4번).
  //   그래서 득표 수가 아니라 "나온 횟수 중 몇 번 골랐나"로 견줍니다. tally 값도 4번 기준으로 맞춰 두어
  //   문제 화면이 계산하는 "이 유형이 나온 정도(%)"가 100%까지 올바르게 나옵니다.
  const order = ["value", "flex", "exp", "saver", "giver"];
  const appear = {};
  SPENDINGTYPE_QUESTIONS.forEach((q) => q.options.forEach((o) => { appear[o.key] = (appear[o.key] || 0) + 1; }));
  order.forEach((key) => { tally[key] = ((tally[key] || 0) * SPENDINGTYPE_APPEARANCES) / (appear[key] || SPENDINGTYPE_APPEARANCES); });
  let bestCount = -1;
  order.forEach((key) => { bestCount = Math.max(bestCount, tally[key]); });
  const tied = order.filter((key) => Math.abs(tally[key] - bestCount) < 1e-9);
  // 동점이면 답 모양에 따라 골고루 하나를 정합니다. 같은 답이면 늘 같은 결과예요.
  let mix = 7;
  order.forEach((key, i) => { mix = (mix * 31 + Math.round(tally[key] * 3) * (i + 3)) % 9973; });
  return getSpendingTypeById(tied[mix % tied.length]);
}

/* 결과 화면에 덧붙는 내용 (quiz-plus.js 가 카드로 그려요) */
window.QP_MORE = {
  "value": {"m": ["같은 물건을 세 군데에서 가격을 확인함", "\"조금만 더 알아보고\"가 입버릇", "산 뒤에 더 싼 곳을 발견하면 하루 종일 생각남"], "t": "꼼꼼하게 고른 덕분에 후회가 적었어요. 가끔은 알아보지 않고 사는 가벼움도 누려 보세요."},
  "flex": {"m": ["택배 알림이 하루의 낙임", "\"이건 나에게 주는 선물\"이라는 말을 자주 함", "결제 문자를 보고 잠깐 놀란 적 있음"], "t": "스스로를 아낄 줄 아는 사람이에요. 오늘은 사지 않고도 기분 좋아지는 일을 하나 찾아보세요."},
  "exp": {"m": ["달력에 예매해 둔 일정이 늘 하나쯤 있음", "기념품은 안 사도 그 동네 맛집은 꼭 감", "\"그때 가길 잘했다\"는 말을 자주 함"], "t": "당신이 쓴 돈은 이야기가 되어 남았어요. 다음에 떠날 곳을 정해 두는 것만으로도 한 주가 가벼워져요."},
  "saver": {"m": ["필요한 물건도 한 달쯤 고민하다 삼", "포인트와 쿠폰은 끝까지 챙겨 씀", "친구들이 \"너는 돈 안 쓰잖아\"라고 말함"], "t": "잘 지켜 온 만큼 든든해졌어요. 이번 달에는 지금의 나에게도 작은 것 하나 허락해 주세요."},
  "giver": {"m": ["계산대 앞에서 카드를 먼저 내밀고 있음", "\"이거 보니까 네 생각 나서\"를 자주 말함", "내 옷은 몇 년째 그대로인데 선물은 자주 삼"], "t": "당신의 넉넉함을 주변은 다 알고 있어요. 이번에는 \"오늘은 네가 사\"라고 편하게 말해 보세요."}
};
