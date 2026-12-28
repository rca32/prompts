export default {
  order: 7,
  title: '다음번에는 하지 않아도 될 일 찾기',
  category: '발견',
  mode: '추가형',
  skills: ['복합 작업', '도구 사용'],
  tags: ['자동화', '생산성', '반복업무'],
  cover: 'automation.webp',
  description: '오늘 업무를 마치면서 어떤 정보를 반복해서 옮기는지, 어느 단계에서 매번 같은 판단을 내리는지 살펴보세요. 다음 주에 할 일도 줄여 보세요.',
  tip: '실제로 쓰는 자료와 작업 순서를 제공하면 구체적인 제안이 나옵니다. 먼저 없애도 되는 단계인지 살펴본 뒤 자동화를 결정하세요.',
  ko: `작업하면서 어떤 절차를 반복하는지, 언제 같은 정보를 여러 곳에 옮기는지, 어디서 사람의 판단이 필요한지 구분해 기록해 줘.

본래 결과물을 먼저 완성해 줘. 그런 다음 이 업무를 다음번에 줄이거나 없앨 방법 하나를 추천해 줘. 근거가 된 실제 단계와 효과를 확인할 작은 실험, 사람이 계속 확인해야 할 부분을 알려줘. 자동화는 제안까지만 해 줘.`,
  original: `As you work, distinguish repeated steps, transfers of the same information and points requiring human judgment.

Deliver the requested work first. Then recommend one way to reduce or eliminate work next time. Refer to an observed step, suggest a small test and identify what still needs human review. Do not implement the automation yet.`,
  input: {
    label: '반복하는 업무',
    placeholder: '오늘 처리할 일과 평소 작업 순서를 적어보세요.',
    example: '첨부한 세 팀의 주간 업무 표에서 지연된 건을 추려 회의 안건으로 정리해 줘. 매주 이 표를 보고 회의록과 공유 메일에 같은 내용을 옮기고 있어.',
    position: 'before'
  }
}
