/* ============================================================
   인생을 게임으로 치면 내 포지션은? - 문항 및 결과 데이터
   ※ 본 콘텐츠는 재미 목적의 심리테스트이며 전문적인 진단이 아닙니다.
   tools/new-test.ps1 로 생성됨 - content/tests/game-position.json 을 고치세요
   ============================================================ */

const GAMEPOSITION_QUESTIONS = [
  {
    text: "조별과제 첫 회의, 화이트보드에 역할 분담표가 붙었다.",
    options: [
      { text: "다들 피하는 '발표+질의응답' 칸에 이름을 쓴다", key: "tank" },
      { text: "점수 제일 큰 '핵심 분석' 칸부터 찜한다", key: "dealer" },
    ],
  },
  {
    text: "후배가 거래처 메일에 오타를 내서 팀 분위기가 싸해졌다.",
    options: [
      { text: "탕비실로 데려가 \"나도 작년에 그랬어\" 한다", key: "healer" },
      { text: "말없이 정정 메일 초안을 써서 보내 준다", key: "support" },
    ],
  },
  {
    text: "2시간째 결론 없는 회의, 다들 눈치만 보고 있다.",
    options: [
      { text: "끝나기 5분 전 \"그럼 B안으로 가죠\" 한마디", key: "assassin" },
      { text: "\"제가 먼저 깨질게요\" 하고 반대 의견을 받는다", key: "tank" },
    ],
  },
  {
    text: "프로젝트 대성공, 회식 자리에서 내가 건배사를 하게 됐다.",
    options: [
      { text: "\"제가 맡은 매출 30% 상승을 위하여!\"", key: "dealer" },
      { text: "\"밤샌 우리 팀 다크서클을 위하여!\"", key: "healer" },
    ],
  },
  {
    text: "출시 하루 전날 밤, 서버가 갑자기 버벅이기 시작했다.",
    options: [
      { text: "야식이랑 체크리스트 챙겨서 옆에 대기한다", key: "support" },
      { text: "로그를 뒤져 범인 코드 한 줄을 찾아낸다", key: "assassin" },
    ],
  },
  {
    text: "팀장 보고 자리, 둘 중 더 속 터지는 장면은?",
    options: [
      { text: "\"누가 맡을래요?\"에 30초째 다들 침묵", key: "tank" },
      { text: "내가 낸 성과가 '팀 전체 노력'으로 퉁쳐짐", key: "dealer" },
    ],
  },
  {
    text: "옆자리 동료가 오늘따라 한숨을 벌써 열 번째 쉬고 있다.",
    options: [
      { text: "메신저로 \"커피 콜? 무슨 일 있어?\" 보낸다", key: "healer" },
      { text: "그 사람 오늘 마감 하나를 슬쩍 가져간다", key: "support" },
    ],
  },
  {
    text: "회사 TF 팀에 차출됐다. 내가 탐나는 자리는?",
    options: [
      { text: "막판 뒤집기용 비장의 카드 담당", key: "assassin" },
      { text: "실적 숫자를 제일 많이 뽑는 최전방", key: "dealer" },
    ],
  },
  {
    text: "축제 부스 운영 중, 손님 컴플레인이 크게 터졌다.",
    options: [
      { text: "\"제가 책임자입니다\" 하고 앞에 나선다", key: "tank" },
      { text: "빈 계산대로 가서 밀린 줄부터 줄인다", key: "support" },
    ],
  },
];

const GAMEPOSITION_APPEARANCES = 4;

const GAMEPOSITION_RESULTS = [
  {
    id: "tank",
    emoji: "🛡️",
    title: "탱커",
    subtitle: "제일 앞에서 다 맞아주는 타입",
    summary: "아무도 안 하려는 일을 가져오고, 비난이 날아올 때 앞에 서는 타입이에요. 팀이 굴러가는 건 상당 부분 이 역할 덕분입니다. 문제는 이 자리가 고정되기 쉽다는 점이에요. 방어력이 높다고 데미지를 안 받는 건 아니니, 힘들 때는 힘들다고 말해도 됩니다.",
    traits: ["궂은일을 먼저 가져옴", "총대 메는 걸 피하지 않음", "힘들어도 티를 잘 안 냄"],
    color: "#2563EB",
    compat: {
      best: { id: "healer", reason: "앞에서 버티는 나를 챙겨주는 최고의 조합이에요" },
      worst: { id: "assassin", reason: "치고 빠지는 상대와 책임을 나누는 방식이 달라요" },
    },
  },
  {
    id: "dealer",
    emoji: "⚔️",
    title: "딜러",
    subtitle: "숫자로 증명하는 타입",
    summary: "결과를 만들어내는 데 집중하는 타입이에요. 목표가 분명하고 성과도 확실하게 남깁니다. 팀에 이런 사람이 있으면 진도가 나가죠. 다만 내 몫이 드러나지 않으면 크게 흔들릴 수 있어요. 성과를 알리는 건 정당한 일이지만, 팀의 숫자도 같이 말하면 훨씬 단단해집니다.",
    traits: ["성과와 결과에 집중함", "기여가 드러나는 걸 중요하게 여김", "목표가 분명할 때 가장 강함"],
    color: "#DC2626",
    compat: {
      best: { id: "support", reason: "뒤를 받쳐주는 상대가 있으면 화력이 제대로 나와요" },
      worst: { id: "healer", reason: "속도를 내는 나와 사람을 챙기는 상대의 우선순위가 달라요" },
    },
  },
  {
    id: "healer",
    emoji: "💚",
    title: "힐러",
    subtitle: "팀의 멘탈을 붙잡는 타입",
    summary: "성과보다 사람이 먼저 보이는 타입이에요. 누가 지쳤는지, 누가 소외됐는지 제일 먼저 알아챕니다. 조직 연구에서 성과 좋은 팀의 공통점으로 꼽히는 게 '실수를 말해도 안전한 분위기'인데, 그걸 만드는 사람이 바로 이 포지션이에요. 다만 내 멘탈은 누가 챙기는지도 생각해주세요.",
    traits: ["사람의 상태를 먼저 살핌", "분위기를 지키는 역할을 맡음", "정작 본인은 잘 안 챙김"],
    color: "#16A34A",
    compat: {
      best: { id: "tank", reason: "앞에서 버티는 상대를 내가 받쳐주면 팀이 안 무너져요" },
      worst: { id: "dealer", reason: "성과를 밀어붙이는 속도가 나에겐 부담스러울 수 있어요" },
    },
  },
  {
    id: "support",
    emoji: "🎯",
    title: "서포터",
    subtitle: "없으면 그제야 티가 나는 타입",
    summary: "빈자리를 조용히 메우는 타입이에요. 요란하지 않아서 눈에 잘 안 띄지만, 빠지는 순간 팀이 삐걱대죠. 준비물을 챙기고, 놓친 걸 잡아내고, 흐름을 이어줍니다. 다만 공이 나에게 잘 안 돌아오는 자리이기도 해요. 내가 한 일은 내가 말해도 괜찮습니다.",
    traits: ["빈자리를 알아서 메움", "생색내지 않고 챙김", "빠지면 그제야 존재감이 드러남"],
    color: "#0D9488",
    compat: {
      best: { id: "dealer", reason: "내가 받쳐주면 상대의 성과가 제대로 터져요" },
      worst: { id: "assassin", reason: "혼자 움직이는 상대라 내 서포트가 닿을 틈이 적어요" },
    },
  },
  {
    id: "assassin",
    emoji: "🗡️",
    title: "암살자",
    subtitle: "결정적인 순간에만 등장하는 타입",
    summary: "평소엔 조용하다가 중요한 순간에 판을 바꾸는 타입이에요. 핵심을 정확히 짚고 타이밍을 볼 줄 압니다. 회의에서 말수는 적은데 한마디가 결론을 바꾸는 사람이죠. 다만 과정에 참여하지 않으면 그 한마디도 힘을 잃어요. 결정적 순간 전에 자리를 지키는 것도 실력입니다.",
    traits: ["핵심을 정확히 짚음", "말은 적고 타이밍이 좋음", "과정보다 결정적 순간에 강함"],
    color: "#7C3AED",
    compat: {
      best: { id: "healer", reason: "혼자 움직이는 나를 팀과 이어주는 역할이라 잘 맞아요" },
      worst: { id: "tank", reason: "늘 앞에 서는 상대가 보기엔 내가 빠져 있는 것처럼 보여요" },
    },
  },
];

function getGamePositionById(id) {
  return GAMEPOSITION_RESULTS.find((r) => r.id === id);
}

function tallyToGamePositionResult(tally) {
  // [2026-12-07] 문항을 9개로 줄이면서 유형마다 보기에 나오는 횟수가 달라졌어요(3~4번).
  //   그래서 득표 수가 아니라 "나온 횟수 중 몇 번 골랐나"로 견줍니다. tally 값도 4번 기준으로 맞춰 두어
  //   문제 화면이 계산하는 "이 유형이 나온 정도(%)"가 100%까지 올바르게 나옵니다.
  const order = ["tank", "dealer", "healer", "support", "assassin"];
  const appear = {};
  GAMEPOSITION_QUESTIONS.forEach((q) => q.options.forEach((o) => { appear[o.key] = (appear[o.key] || 0) + 1; }));
  order.forEach((key) => { tally[key] = ((tally[key] || 0) * GAMEPOSITION_APPEARANCES) / (appear[key] || GAMEPOSITION_APPEARANCES); });
  let bestCount = -1;
  order.forEach((key) => { bestCount = Math.max(bestCount, tally[key]); });
  const tied = order.filter((key) => Math.abs(tally[key] - bestCount) < 1e-9);
  // 동점이면 답 모양에 따라 골고루 하나를 정합니다. 같은 답이면 늘 같은 결과예요.
  let mix = 7;
  order.forEach((key, i) => { mix = (mix * 31 + Math.round(tally[key] * 3) * (i + 3)) % 9973; });
  return getGamePositionById(tied[mix % tied.length]);
}

/* 결과 화면에 덧붙는 내용 (quiz-plus.js 가 "일상에서 이런 순간에 티가 나요" 카드로 그려요)
   m: 일상 장면 3가지 · t: 건네는 한마디. 결과 id 를 그대로 열쇠로 씁니다. */
window.QP_MORE = {
  "tank": {"m": ["곤란한 일이 생기면 \"제가 할게요\"가 먼저 나옴", "욕먹는 자리, 책임지는 자리를 피하지 않음", "다들 뒤로 물러설 때 한 발 앞으로 나감"], "t": "앞에서 막아 주는 사람 덕에 팀이 움직여요. 맞은 만큼 회복할 시간도 꼭 챙기세요. 체력이 떨어진 탱커는 아무도 못 지켜요."},
  "dealer": {"m": ["성과가 숫자로 보여야 일한 것 같음", "어려운 과제일수록 승부욕이 붙음", "내 몫이 묻히면 유난히 억울함"], "t": "결과를 내는 힘이 확실해요. 길을 열어 준 동료를 한 번씩 언급해 주면 다음 판에서 더 좋은 지원을 받아요."},
  "healer": {"m": ["표정이 안 좋은 사람이 제일 먼저 눈에 들어옴", "갈등이 생기면 양쪽 얘기를 따로 들어 줌", "팀 분위기가 가라앉으면 내가 더 힘듦"], "t": "사람을 살피는 건 아무나 못 하는 일이에요. 남의 체력만 채우지 말고 내 체력 칸도 가끔 확인하세요."},
  "support": {"m": ["누가 놓친 일을 말없이 채워 둠", "공유 문서와 일정표를 정리하는 게 내 몫이 돼 있음", "티 나는 자리보다 뒤에서 판을 굴리는 게 편함"], "t": "없으면 바로 티가 나는 자리예요. 한 일을 가끔 소리 내어 알려 주세요. 알려야 고마움도 제때 돌아와요."},
  "assassin": {"m": ["평소엔 조용하다가 막판에 한 방을 넣음", "길게 설명하기보다 핵심 한 줄로 정리함", "혼자 집중할 때 능률이 가장 좋음"], "t": "결정적인 순간을 아는 감각이 있어요. 중간 과정을 조금만 나눠 주면 팀이 그 한 방을 더 믿고 기다려요."}
};
