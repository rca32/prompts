export default {
  order: 8,
  title: '6개월 뒤의 개발자에게 인수인계하기',
  category: '관찰',
  mode: '지속형',
  skills: ['복합 작업', '장기 맥락 유지', '도구 사용'],
  tags: ['코드리뷰', '유지보수', '개발'],
  cover: 'maintenance.webp',
  description: '코드를 처음 읽을 동료가 어디에서 막힐지 예상해 봅니다. 숨은 의존성을 기록하고 어떤 선택 때문에 나중에 변경 비용이 커질지도 메모합니다.',
  tip: '저장소의 프로젝트 지침에 넣고 허용할 수정 범위를 정하세요. 인수인계 메모에는 실제 파일 경로가 있는지 확인하세요.',
  ko: `기능을 구현할 때마다 6개월 뒤에 이 코드를 처음 인수할 개발자를 생각해 줘. 그 개발자가 놓치기 쉬운 의존성, 예외 조건, 변경 비용이 큰 결정을 찾아 줘.

요청한 변경 범위 안에서 동작을 보존하고 테스트로 확인할 수 있는 작은 문제만 함께 고쳐 줘. 나머지는 인수인계 메모로 남겨 줘. 각각 파일 위치, 어떤 변경에서 문제가 생기는지, 확인할 테스트를 적어 줘. 근거가 없으면 생략해 줘.`,
  original: `Whenever you implement a feature, look for dependencies, edge cases and costly decisions a developer inheriting the code in six months might miss.

Within scope, fix only minor issues that preserve behavior and can be tested. Leave handoff notes for the rest. Include a file location, the change that could cause trouble and a relevant test. Omit unsupported concerns.`,
  input: {
    label: '개발 요청',
    placeholder: '기능과 수정해도 되는 범위를 적어보세요.',
    example: '장바구니에서 쿠폰 두 장을 적용할 수 있게 해 줘. 할인 계산 모듈과 관련 테스트만 수정하고 결제 API는 그대로 유지해 줘.',
    position: 'before'
  }
}
