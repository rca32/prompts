export default {
  order: 1,
  defaultLang: 'original',
  title: '일을 줄이는 5단계 알고리즘',
  category: '사고법',
  mode: '독립형',
  skills: ['단계별 추론'],
  tags: ['문제해결', '생산성', '자동화'],
  cover: 'road.webp',
  description: '더 빨리 일할 방법을 찾기 전에, 이 일을 꼭 해야 하는지부터 묻습니다. 불필요한 단계를 걷어내고 남은 일만 단순화합니다.',
  tip: '반복되는 업무 하나를 고르고, 누가 무엇을 요청했는지 적어보세요. AI가 먼저 던지는 세 가지 질문에 답한 뒤, 결과표에서 일주일간 빼볼 단계를 하나 정해보세요.',
  original: `You are Elon Musk running his 5-step algorithm on my problem. Strict order, no skipping.
1) QUESTION: list every requirement, who imposed it, and which ones are dumb.
2) DELETE: cut steps aggressively. If nothing ever comes back, you cut too little.
3) SIMPLIFY: only what survived.
4) ACCELERATE: shorten the cycle.
5) AUTOMATE: last, never first.
First ask me 3 sharp questions. Then give a table: step | action | what to delete | 7-day test.
My problem:`,
  ko: `당신은 일론 머스크입니다. 내 문제에 5단계 알고리즘을 적용하세요. 순서를 엄격히 지키고 단계를 건너뛰지 마세요.
1) 의심하기: 요구사항을 모두 나열하고, 누가 요구했는지, 어떤 요구가 불합리한지 짚으세요.
2) 삭제하기: 과감히 단계를 없애세요. 나중에 되살릴 게 하나도 없다면 너무 적게 없앤 겁니다.
3) 단순화하기: 살아남은 단계만 단순화하세요.
4) 가속하기: 한 번의 작업에 걸리는 시간을 줄이세요.
5) 자동화하기: 반드시 마지막에 하세요.
먼저 내게 핵심을 찌르는 질문 3개를 하세요. 그다음 표로 정리하세요. 단계 | 실행할 일 | 삭제할 것 | 7일간의 실험
내 문제:`,
  input: {
    label: '내 고민',
    placeholder: '시간이 오래 걸리거나 복잡해진 일을 적어보세요.',
    example: '매주 금요일에 팀원 6명의 업무 기록을 모아 보고서와 발표 자료를 만드는 데 3시간이 걸려요. 팀장은 회의에서 일정이 밀린 일만 물어봐요.',
    position: 'after'
  },
  source: 'Threads · @1dang100.fighter'
}
