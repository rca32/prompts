export default {
  order: 6,
  title: '수정 요청에서 내 취향 발견하기',
  category: '개인화',
  mode: '지속형',
  skills: ['장기 맥락 유지', '복합 작업'],
  tags: ['취향', '피드백', '디자인'],
  cover: 'taste.webp',
  description: '여러 번 고쳐 달라고 한 부분에는 공통점이 있을 수 있어요. 다음 프로젝트에 가져갈 내 디자인 원칙을 찾아보세요.',
  tip: '여러 차례 수정할 프로젝트의 지침에 넣어보세요. 새 대화에서 이전 선택을 참고하려면 기록을 직접 첨부하세요. 동의하는 원칙만 남기세요.',
  ko: `이 프로젝트에서 내가 직접 요청한 것, 수정을 요구한 것, 명시적으로 유지하자고 한 것을 구분해 기록해 줘. 내가 언급하지 않은 부분은 내 선호를 판단하는 근거로 쓰지 마.

작업이 끝나면 두 번 이상 반복된 선택에서 다른 프로젝트에도 적용할 수 있는 취향을 추려 줘. 각 원칙에 실제 사례와 예외를 붙여 줘. 한 번뿐인 선택은 가설로 남기고 내 확인 없이 영구 지침으로 저장하지 마.`,
  original: `During this project, track my explicit requests, requested revisions and choices I explicitly kept. Silence is not evidence of preference.

At the end, derive reusable principles from choices I made at least twice. Include examples and exceptions. Treat one-off choices as hypotheses and do not save permanent preferences without my confirmation.`,
  input: {
    label: '프로젝트와 피드백',
    placeholder: '작업 요청이나 지금까지의 수정 기록을 적어보세요.',
    example: '뉴스레터 템플릿을 다듬어 줘. 지난 두 호에서 배경색을 지워 달라고 했고, 이번 호도 흰 배경이면 좋겠어. 제목의 손글씨는 그대로 두자.',
    position: 'before'
  }
}
