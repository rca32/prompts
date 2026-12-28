export default {
  order: 3,
  title: '아직 묻지 못한 질문 찾기',
  category: '발견',
  mode: '추가형',
  skills: ['복합 작업', '도구 사용'],
  tags: ['리서치', '가설', '질문'],
  cover: 'questions.webp',
  description: '조사하다 발견한 모순이나 뜻밖의 연결을 다음 질문으로 바꿉니다. 익숙한 답만 반복해서 나올 때 붙여보세요.',
  tip: '자료를 읽을 수 있는 환경에서 조사 요청 뒤에 붙이세요. 다음 질문 중 하나를 골라 원래 결론이 달라질지 확인해 보세요.',
  ko: `조사하면서 내 첫 가정을 흔드는 증거, 서로 맞지 않는 자료, 다른 분야와의 뜻밖의 연결을 발견하면 출처와 함께 기록해 줘.

먼저 내 질문에 답해 줘. 그다음 답을 가장 크게 바꿀 수 있는 후속 질문을 최대 세 개 골라 줘. 각각 어떤 발견에서 나온 질문인지, 무엇을 확인하면 판단이 달라질지 알려줘. 근거가 약하면 개수를 채우지 않아도 돼.`,
  original: `As you research, note evidence that challenges my starting assumptions, conflicting sources and unexpected connections to other fields. Record a source for each finding.

Answer my original question first. Then suggest up to three follow-up questions that could change the answer most. For each, cite the finding that prompted it and explain what evidence would change the decision. Skip weak suggestions.`,
  input: {
    label: '조사할 질문',
    placeholder: '궁금한 주제와 현재 생각을 적어보세요.',
    example: '개발팀의 회의를 줄이면 업무 집중도가 올라갈까? 공개 연구를 살펴보고 다음 분기에 시도할 만한 방법을 추천해 줘.',
    position: 'before'
  }
}
