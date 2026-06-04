/**
 * LS Instructor Pool Verification Web App - Mock Data
 * Realistic profiles of instructors with lecture histories at LS affiliates.
 */

export const mockInstructors = [
  {
    id: "inst_001",
    name: "김진우",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jinwoo",
    affiliation: "DX융합기술원",
    position: "소장 / 공학박사",
    contact: {
      email: "jw.kim@dxtech.or.kr",
      phone: "010-1234-5678"
    },
    lectureAreas: ["DX", "AI"],
    status: "Verified",
    avgScore: 4.85,
    fitEvaluation: "제조 및 엔지니어링 기반의 DX 교육에 강점이 있으며, LS그룹 계열사들의 비즈니스 모델에 맞춤형 강의를 제공하여 현업 적용도가 매우 높은 강사입니다.",
    fitTags: ["LS 가치 부합", "실무 중심", "학습자 소통 우수", "사례 중심"],
    unfitTags: [],
    lectureHistory: [
      {
        id: "lec_101",
        affiliate: "LS전선",
        topic: "IoT 기반 스마트 팩토리 구현 전략 및 현장 적용 사례",
        date: "2026-02-15",
        participantType: "팀장급 및 공장 실무 책임자",
        rating: 4.9,
        feedback: "실제 타 제조업 및 동종 업계의 IoT 도입 사례를 구체적인 데이터와 함께 설명해주어 매우 유용했습니다."
      },
      {
        id: "lec_102",
        affiliate: "LS일렉트릭",
        topic: "제조 데이터 분석과 머신러닝 실무 기초 과정",
        date: "2026-04-10",
        participantType: "현업 연구원 및 실무 엔지니어",
        rating: 4.8,
        feedback: "코드 실습과 제조 설비 이상 감지 모델 구축 실무를 병행하여 현업에 바로 적용하기 좋은 구성이었습니다."
      }
    ]
  },
  {
    id: "inst_002",
    name: "이지현",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jihyun",
    affiliation: "H&C 리더십센터",
    position: "대표",
    contact: {
      email: "jh.lee@hncleader.com",
      phone: "010-2345-6789"
    },
    lectureAreas: ["Leadership", "Global Business"],
    status: "Verified",
    avgScore: 4.7,
    fitEvaluation: "다양한 직급별 맞춤형 리더십 프로그램을 기획하고 진행하며, 특히 LS의 파트너십 정신과 일치하는 코칭 기술을 보유하고 있어 학습자들의 몰입도가 높습니다.",
    fitTags: ["학습자 소통 우수", "LS 가치 부합", "몰입도 높음", "열정적인 강의"],
    unfitTags: ["이론 치중"],
    lectureHistory: [
      {
        id: "lec_201",
        affiliate: "LS MnM",
        topic: "차세대 여성 리더십 역량 강화 및 소프트 스킬 워크숍",
        date: "2025-11-20",
        participantType: "과차장급 여성 인재",
        rating: 4.6,
        feedback: "강의는 훌륭하나 초반부에 학술 이론적인 설명이 길어 실습 시간이 약간 부족했던 점이 아쉽습니다."
      },
      {
        id: "lec_202",
        affiliate: "LS ITC",
        topic: "애자일 조직에서의 팀워크 극대화를 위한 코칭 리더십",
        date: "2026-01-18",
        participantType: "IT 프로젝트 PM 및 팀장급",
        rating: 4.8,
        feedback: "다양한 상황극과 롤플레잉을 통해 실제 현장에서 팀원들과 어떻게 대화해야 할지 배울 수 있어서 좋았습니다."
      }
    ]
  },
  {
    id: "inst_003",
    name: "박태영",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Taeyoung",
    affiliation: "딥러닝랩스",
    position: "대표 연구원",
    contact: {
      email: "ty.park@deeplearninglabs.io",
      phone: "010-3456-7890"
    },
    lectureAreas: ["AI", "DX"],
    status: "Under Review",
    avgScore: 4.1,
    fitEvaluation: "기술적 역량은 뛰어나고 코딩 실습 위주의 강의는 우수하나, 비전공자 대상 교육 시 기술 용어 설명이 다소 어렵고 난이도 조절에 아쉬움이 있습니다.",
    fitTags: ["실무 중심", "현업 적용도 높음"],
    unfitTags: ["일방향 진행", "난이도 조절 실패"],
    lectureHistory: [
      {
        id: "lec_301",
        affiliate: "LS엠트론",
        topic: "Python을 활용한 현업 데이터 크롤링 및 업무 자동화 기초",
        date: "2026-03-05",
        participantType: "비IT 직군 일반 사원",
        rating: 4.2,
        feedback: "강의 내용이 파이썬을 처음 배우는 초보자들에게는 다소 빠르고 어려워 따라가기 힘든 부분이 있었습니다."
      },
      {
        id: "lec_302",
        affiliate: "LS전선",
        topic: "LLM API 활용 사내 맞춤형 챗봇 구축 실습 과정",
        date: "2026-05-12",
        participantType: "IT 개발자 및 DX 추진 인력",
        rating: 4.0,
        feedback: "개발자 대상이라 적절한 수준이었으나, 강사님이 질문에 대해 일방적으로 답변하고 넘어가는 경우가 종종 있었습니다."
      }
    ]
  },
  {
    id: "inst_004",
    name: "최성우",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sungwoo",
    affiliation: "그린에스지 컨설팅",
    position: "수석연구위원",
    contact: {
      email: "sw.choi@greenesg.co.kr",
      phone: "010-4567-8901"
    },
    lectureAreas: ["ESG"],
    status: "Verified",
    avgScore: 4.9,
    fitEvaluation: "최신 ESG 규제 동향과 글로벌 제조기업의 공급망 ESG 대응 전략을 구체적인 사례와 함께 알기 쉽게 설명하여 임원부터 현업 실무자까지 만족도가 최상위권입니다.",
    fitTags: ["LS 가치 부합", "사례 중심", "질의응답 성실", "학습자 소통 우수"],
    unfitTags: [],
    lectureHistory: [
      {
        id: "lec_401",
        affiliate: "LS일렉트릭",
        topic: "EU 공급망 실사법 대응과 협력사 ESG 경영 지원 실무",
        date: "2026-01-22",
        participantType: "구매 및 협력사 관리 임원/팀장급",
        rating: 4.9,
        feedback: "향후 LS일렉트릭이 마주할 글로벌 수출 관련 리스크를 명확하게 짚어주고 실천 과제를 제시해 주었습니다."
      },
      {
        id: "lec_402",
        affiliate: "LS MnM",
        topic: "글로벌 탄소 배출권 거래제와 제련 산업 친환경 혁신",
        date: "2026-03-18",
        participantType: "환경안전 및 생산 현장 관리자",
        rating: 4.9,
        feedback: "어려운 환경 규제 법률을 제조 현장 관점에 맞게 풀어주셔서 실무에 직접적으로 도움이 되었습니다."
      }
    ]
  },
  {
    id: "inst_005",
    name: "정우성",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Woosung",
    affiliation: "글로벌비즈니스 파트너스",
    position: "대표 파트너",
    contact: {
      email: "ws.jung@gbpartners.com",
      phone: "010-5678-9012"
    },
    lectureAreas: ["Global Business", "Leadership"],
    status: "Verified",
    avgScore: 4.6,
    fitEvaluation: "해외 M&A와 글로벌 신사업 진출 전략 분야에서 풍부한 현업 경험을 보유하고 있으며, 스토리텔링식 강의 구성으로 몰입도가 뛰어납니다. 다만, 가끔 개인 저서나 컨설팅 회사 홍보성 언급이 있습니다.",
    fitTags: ["LS 가치 부합", "몰입도 높음", "경험 풍부"],
    unfitTags: ["개인 홍보 심함"],
    lectureHistory: [
      {
        id: "lec_501",
        affiliate: "LS엠트론",
        topic: "북미 트랙터 시장 확대전략 및 현지 딜러망 파트너십 구축",
        date: "2025-10-15",
        participantType: "글로벌 사업 담당 임원 및 부장급",
        rating: 4.5,
        feedback: "강사의 글로벌 실전 협상 스토리가 흥미로웠으나 강사님 개인 유튜브와 컨설팅 서비스에 대해 지나치게 자주 설명하시는 부분이 눈에 띄었습니다."
      },
      {
        id: "lec_502",
        affiliate: "LS전선",
        topic: "글로벌 해저 케이블 프로젝트 비즈니스 협상 및 리스크 관리",
        date: "2026-02-28",
        participantType: "해외영업 및 프로젝트 PM 담당자",
        rating: 4.7,
        feedback: "실제 국제 중재 사례와 발주처 대응 기법 등 해외영업 담당자에게 뼈가 되고 살이 되는 내용이 가득했습니다."
      }
    ]
  },
  {
    id: "inst_006",
    name: "한예슬",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Yeseul",
    affiliation: "크리에이티브 워크샵",
    position: "원장",
    contact: {
      email: "ys.han@creativeworkshop.net",
      phone: "010-6789-0123"
    },
    lectureAreas: ["DX", "Leadership"],
    status: "Verified",
    avgScore: 4.75,
    fitEvaluation: "참여형 디자인 씽킹 워크숍을 전문적으로 진행하며, 학습자들의 자발적인 아이디어 도출과 활발한 상호작용을 유도하는 능력이 매우 뛰어납니다.",
    fitTags: ["학습자 소통 우수", "창의적 접근", "실무 중심"],
    unfitTags: [],
    lectureHistory: [
      {
        id: "lec_601",
        affiliate: "LS ITC",
        topic: "DX 서비스 기획을 위한 디자인 씽킹 및 아이디어 퍼실리테이션",
        date: "2026-03-20",
        participantType: "DX 추진 TF 팀원 및 기획자",
        rating: 4.8,
        feedback: "이론 강의 위주에서 벗어나 포스트잇을 붙이고 치열하게 토론하며 실제 신규 서비스 기획안 초안을 완성할 수 있어 보람찼습니다."
      },
      {
        id: "lec_602",
        affiliate: "LS일렉트릭",
        topic: "스마트 에너지 신사업 기획 워크숍 및 린스타트업 실습",
        date: "2026-05-18",
        participantType: "신임 과장급 승진자",
        rating: 4.7,
        feedback: "다양한 사업 아이디어를 비즈니스 모델 캔버스 양식에 맞춰 검증해보면서 혁신 마인드셋을 키울 수 있었습니다."
      }
    ]
  },
  {
    id: "inst_007",
    name: "강동원",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Dongwon",
    affiliation: "넥스트에이아이 에듀",
    position: "대표 강사",
    contact: {
      email: "dw.kang@nextai.edu",
      phone: "010-7890-1234"
    },
    lectureAreas: ["AI"],
    status: "Warning",
    avgScore: 3.5,
    fitEvaluation: "강의 중간에 개인 활동 홍보 및 특정 커뮤니티 언급이 많아 부적절하며, 제조업을 비하하는 뉘앙스나 정치적인 발언을 섞어 강의를 진행하여 현업 학습자들의 공식적인 항의가 여러 건 접수되었습니다.",
    fitTags: ["실무 중심"],
    unfitTags: ["개인 홍보 심함", "비유 부적절", "정치 발언"],
    lectureHistory: [
      {
        id: "lec_701",
        affiliate: "LS ITC",
        topic: "생성형 AI 프롬프트 엔지니어링 활용 실무 생산성 향상",
        date: "2026-02-05",
        participantType: "전사 사무직 대상",
        rating: 3.8,
        feedback: "AI 툴의 유용함은 느꼈으나, 강사님이 강의와 무관한 본인 소셜 미디어 홍보와 시사 정치 관련 개인 의견을 장시간 늘어놓아 눈살이 찌푸려졌습니다."
      },
      {
        id: "lec_702",
        affiliate: "LS엠트론",
        topic: "스마트 농기계 비전 센서 데이터 라벨링 및 모델 학습 실무",
        date: "2026-04-22",
        participantType: "R&D 연구소 연구원",
        rating: 3.2,
        feedback: "공장 생산직을 단순 작업자로 비하하며 부적절한 비유를 든 점이 듣기 거북했고, 전반적인 강의 매너가 개선되어야 한다고 봅니다."
      }
    ]
  },
  {
    id: "inst_008",
    name: "윤지아",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jia",
    affiliation: "지속가능경영연구소",
    position: "소장 / 교수",
    contact: {
      email: "ja.yoon@sustainability.re.kr",
      phone: "010-8901-2345"
    },
    lectureAreas: ["ESG", "Global Business"],
    status: "Verified",
    avgScore: 4.8,
    fitEvaluation: "글로벌 ESG 공시 제도 및 탄소중립 공급망 규제와 관련하여 LS그룹 계열사의 글로벌 사업 모델에 맞춘 정교한 맞춤식 교육 내용을 제공하며, 교수법이 안정적입니다.",
    fitTags: ["LS 가치 부합", "사례 중심", "전문성 탁월"],
    unfitTags: [],
    lectureHistory: [
      {
        id: "lec_801",
        affiliate: "LS전선",
        topic: "글로벌 해저 케이블 시장 진출을 위한 ESG 규제와 인증 획득 방안",
        date: "2026-03-08",
        participantType: "해외영업 및 환경안전 기획 관리자",
        rating: 4.8,
        feedback: "해외 수주전에서 환경 인증이 미치는 실질적인 영향을 데이터와 규제 조항을 대조하며 쉽게 가르쳐 주셨습니다."
      },
      {
        id: "lec_802",
        affiliate: "LS MnM",
        topic: "비철금속 제련 공정의 친환경화 및 순환경제 비즈니스 구축 모델",
        date: "2026-05-02",
        participantType: "R&D 연구원 및 환경기획 실무자",
        rating: 4.8,
        feedback: "동제련 비즈니스의 탈탄소 전략 수립에 실질적으로 참고할 수 있는 해외 선도사 벤치마킹 분석이 탁월했습니다."
      }
    ]
  }
];
