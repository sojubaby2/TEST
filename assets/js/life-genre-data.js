/* ============================================================
   내 인생을 드라마로 만들면? - 문항 및 결과 데이터
   ※ 본 콘텐츠는 재미 목적의 심리테스트이며 전문적인 진단이 아닙니다.
   tools/new-test.ps1 로 생성됨 - content/tests/life-genre.json 을 고치세요
   ============================================================ */

const LIFEGENRE_QUESTIONS = [
  {
    text: "오늘 하루를 드라마 예고편 15초로 자른다면, 들어갈 장면은?",
    options: [
      { text: "퇴근길 누군가와 눈이 마주친 3초", key: "romance" },
      { text: "책상 위 정체불명 택배를 발견한 순간", key: "thriller" },
    ],
  },
  {
    text: "친구들한테 지난 주말 얘기를 해 줬다. 친구들 반응은?",
    options: [
      { text: "\"넌 왜 맨날 이런 일이 생기냐\" 박장대소", key: "sitcom" },
      { text: "\"넌 주말도 참 한결같다\" 고개를 끄덕인다", key: "documentary" },
    ],
  },
  {
    text: "인생 사진첩에서 딱 한 장만 남길 수 있다면?",
    options: [
      { text: "혼자 떠난 여행에서 현실을 잊었던 그 밤", key: "fantasy" },
      { text: "그 사람을 처음 만난 날 찍힌 사진", key: "romance" },
    ],
  },
  {
    text: "여행 첫날, 예약한 숙소가 사진이랑 완전히 다르다.",
    options: [
      { text: "\"이거 뭔가 수상한데\" 후기부터 파헤친다", key: "thriller" },
      { text: "\"역시 내 인생\" 하고 인증샷부터 찍는다", key: "sitcom" },
    ],
  },
  {
    text: "내 인생이 OTT에 올라간다면, 썸네일 문구는?",
    options: [
      { text: "\"한 사람의 평범하고 꾸준한 기록\"", key: "documentary" },
      { text: "\"이건 꿈일까, 현실일까\"", key: "fantasy" },
    ],
  },
  {
    text: "친구 다섯 명 모임, 갑자기 정적이 흘렀다.",
    options: [
      { text: "누가 누구한테 서운한지 공기로 느낀다", key: "romance" },
      { text: "아무 말 대잔치로 정적을 깨 버린다", key: "sitcom" },
    ],
  },
  {
    text: "연말에 올해 사진첩을 넘겨 본다.",
    options: [
      { text: "\"이때 이런 일이 터질 줄이야\" 반전투성이", key: "thriller" },
      { text: "비슷한 하루가 차곡차곡, 그게 뿌듯하다", key: "documentary" },
    ],
  },
  {
    text: "샤워하다가 나도 모르게 빠지는 상상은?",
    options: [
      { text: "다른 세계에서 전혀 다른 직업으로 사는 나", key: "fantasy" },
      { text: "아까 했어야 할 웃긴 받아치기 대사", key: "sitcom" },
    ],
  },
  {
    text: "새벽 2시, 잠이 안 올 때 머릿속에 맴도는 대사는?",
    options: [
      { text: "\"그때 그 말을 했어야 했는데\"", key: "romance" },
      { text: "\"잠깐, 그때 그 사람 왜 그랬지?\"", key: "thriller" },
    ],
  },
];

const LIFEGENRE_APPEARANCES = 4;

const LIFEGENRE_RESULTS = [
  {
    id: "romance",
    emoji: "💕",
    title: "로맨스",
    subtitle: "관계가 이야기를 끌고 가는 인생",
    summary: "사람과의 관계에서 삶의 의미를 찾는 타입이에요. 기억에 남는 순간이 대부분 누군가와 얽혀 있고, 감정의 결을 세밀하게 느낍니다. 덕분에 관계를 깊게 만드는 능력이 있죠. 다만 주연이 늘 상대여야 하는 건 아니에요. 내 이야기의 중심에 나를 두는 회차도 필요합니다.",
    traits: ["기억이 사람 중심으로 남음", "관계의 미묘한 변화를 잘 느낌", "감정의 여운이 오래감"],
    color: "#EC4899",
    compat: {
      best: { id: "sitcom", reason: "무거워질 때 웃음으로 풀어주는 장르라 궁합이 좋아요" },
      worst: { id: "thriller", reason: "의심이 많은 전개는 내 감정선을 자꾸 끊어놔요" },
    },
  },
  {
    id: "thriller",
    emoji: "🔪",
    title: "스릴러",
    subtitle: "반전과 복선이 끊이지 않는 인생",
    summary: "이상한 낌새를 남보다 빨리 알아채는 타입이에요. 그냥 넘어가지 않고 끝까지 확인하니 실제로 문제를 미리 막는 경우가 많습니다. 위험 감지 능력이 뛰어난 거죠. 다만 모든 장면에 복선이 있는 건 아니에요. 가끔은 그냥 우연인 일도 있다는 걸 기억하면 훨씬 편해집니다.",
    traits: ["이상한 신호를 빨리 감지함", "그냥 넘어가지 않고 끝까지 확인함", "예상 못한 전개가 자주 생김"],
    color: "#7F1D1D",
    compat: {
      best: { id: "documentary", reason: "사실을 차분히 정리해주는 장르라 내 의심이 정돈돼요" },
      worst: { id: "romance", reason: "감정에 몰입한 상대와 내 경계심이 자주 부딪혀요" },
    },
  },
  {
    id: "sitcom",
    emoji: "😆",
    title: "시트콤",
    subtitle: "매 화가 사건이지만 결국 웃긴 인생",
    summary: "이상한 일이 유난히 자주 생기는데 그걸 다 웃음으로 바꾸는 타입이에요. 같은 사건도 내가 얘기하면 재밌어집니다. 이 능력은 실제로 회복력과 이어져요. 웃어넘길 수 있다는 건 상처가 덜 남는다는 뜻이니까요. 다만 진짜 힘든 날엔 웃기지 않아도 괜찮습니다.",
    traits: ["이상한 일이 자주 생김", "같은 얘기도 재밌게 전달함", "분위기를 가볍게 만드는 재주"],
    color: "#F59E0B",
    compat: {
      best: { id: "romance", reason: "감정이 무거워질 때 내가 풀어주는 조합이라 잘 맞아요" },
      worst: { id: "documentary", reason: "진지한 전개가 길어지면 내가 먼저 지루해져요" },
    },
  },
  {
    id: "documentary",
    emoji: "🎬",
    title: "다큐멘터리",
    subtitle: "묵묵히 쌓아온 기록이 남는 인생",
    summary: "화려한 사건 없이도 꾸준히 쌓아가는 타입이에요. 한 해를 돌아보면 요란한 장면은 없는데 남은 게 확실히 있죠. 이런 삶은 시간이 지날수록 힘이 세집니다. 다만 본인은 그 축적을 잘 못 느껴요. 가끔 지난 기록을 꺼내보면 생각보다 많이 왔다는 걸 알게 됩니다.",
    traits: ["요란하지 않게 꾸준히 쌓음", "기록과 과정을 중요하게 여김", "본인의 성과를 과소평가하는 편"],
    color: "#475569",
    compat: {
      best: { id: "thriller", reason: "예민한 감지력과 내 정리력이 만나면 빈틈이 없어요" },
      worst: { id: "fantasy", reason: "현실에 발을 둔 나와 상상에 사는 상대의 거리가 멀어요" },
    },
  },
  {
    id: "fantasy",
    emoji: "🧙",
    title: "판타지",
    subtitle: "현실 너머를 자주 상상하는 인생",
    summary: "지금 여기 말고 다른 가능성을 자주 떠올리는 타입이에요. 이 상상력이 아이디어와 창작으로 이어지는 경우가 많습니다. 남들이 못 보는 연결을 찾아내죠. 다만 상상이 현실 도피가 되면 지금의 일이 미뤄져요. 떠오른 걸 하나만 실제로 해보면 판타지가 진짜 이야기가 됩니다.",
    traits: ["다른 가능성을 자주 상상함", "남들이 못 보는 연결을 찾아냄", "현실과 상상 사이를 자주 오감"],
    color: "#7C3AED",
    compat: {
      best: { id: "sitcom", reason: "엉뚱함끼리 만나 상상이 웃음으로 이어져요" },
      worst: { id: "documentary", reason: "현실적인 상대에게 내 이야기가 붕 떠 보일 수 있어요" },
    },
  },
];

function getLifeGenreById(id) {
  return LIFEGENRE_RESULTS.find((r) => r.id === id);
}

function tallyToLifeGenreResult(tally) {
  // [2026-12-07] 문항을 9개로 줄이면서 유형마다 보기에 나오는 횟수가 달라졌어요(3~4번).
  //   그래서 득표 수가 아니라 "나온 횟수 중 몇 번 골랐나"로 견줍니다. tally 값도 4번 기준으로 맞춰 두어
  //   문제 화면이 계산하는 "이 유형이 나온 정도(%)"가 100%까지 올바르게 나옵니다.
  const order = ["romance", "thriller", "sitcom", "documentary", "fantasy"];
  const appear = {};
  LIFEGENRE_QUESTIONS.forEach((q) => q.options.forEach((o) => { appear[o.key] = (appear[o.key] || 0) + 1; }));
  order.forEach((key) => { tally[key] = ((tally[key] || 0) * LIFEGENRE_APPEARANCES) / (appear[key] || LIFEGENRE_APPEARANCES); });
  let bestCount = -1;
  order.forEach((key) => { bestCount = Math.max(bestCount, tally[key]); });
  const tied = order.filter((key) => Math.abs(tally[key] - bestCount) < 1e-9);
  // 동점이면 답 모양에 따라 골고루 하나를 정합니다. 같은 답이면 늘 같은 결과예요.
  let mix = 7;
  order.forEach((key, i) => { mix = (mix * 31 + Math.round(tally[key] * 3) * (i + 3)) % 9973; });
  return getLifeGenreById(tied[mix % tied.length]);
}

/* 결과 화면에 덧붙는 내용 (quiz-plus.js 가 "일상에서 이런 순간에 티가 나요" 카드로 그려요)
   m: 일상 장면 3가지 · t: 건네는 한마디. 결과 id 를 그대로 열쇠로 씁니다. */
window.QP_MORE = {
  "romance": {"m": ["기억에 남는 날은 대부분 '누구와' 있었는지로 떠오름", "말 한마디, 표정 하나를 오래 곱씹음", "좋은 일이 생기면 제일 먼저 말하고 싶은 사람이 있음"], "t": "사람이 이야기를 끌고 가는 인생이에요. 관계가 흔들릴 때도 내 드라마의 주인공은 나라는 걸 잊지 마세요."},
  "thriller": {"m": ["평범하게 넘어가는 주가 거의 없음", "작은 이상함을 잘 알아채고 이유를 파고듦", "일이 터지면 오히려 머리가 맑아짐"], "t": "반전이 많은 만큼 대처 능력도 늘었어요. 사건이 없는 조용한 화도 일부러 한 편씩 넣어 주세요."},
  "sitcom": {"m": ["내 실수담이 친구들 단골 안주임", "안 좋은 일도 며칠 뒤엔 웃긴 썰이 돼 있음", "같은 사람들과 같은 자리에서 자주 모임"], "t": "웃음으로 넘기는 건 대단한 회복력이에요. 진짜 힘든 화에서는 웃기려 애쓰지 않아도 괜찮아요."},
  "documentary": {"m": ["매일 비슷한 시간에 비슷한 일을 꾸준히 함", "화려한 변화보다 쌓이는 기록이 좋음", "몇 년 전 사진을 보면 달라진 게 눈에 보임"], "t": "묵묵히 쌓은 시간은 배신하지 않아요. 가끔은 계획에 없던 장면을 하나 넣어 보세요. 기록이 더 풍성해져요."},
  "fantasy": {"m": ["멍하니 있을 때 머릿속에서 다른 세계가 돌아감", "'만약에'로 시작하는 얘기를 좋아함", "현실적인 일 처리는 살짝 미뤄 두는 편"], "t": "상상하는 힘은 아무나 못 가져요. 떠오른 것 중 하나만 작게 현실로 옮겨 보세요. 그게 진짜 모험의 시작이에요."}
};
