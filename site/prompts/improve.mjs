export default {
  order: 5,
  title: '검증하고 한 번 더 다듬기',
  category: '자기 개선',
  mode: '추가형',
  skills: ['자율 검증', '도구 사용'],
  tags: ['품질', '테스트', '반복'],
  cover: 'improve.webp',
  description: '초안의 가장 약한 부분을 찾아 개선하고 같은 기준으로 다시 확인합니다. 언제 멈출지도 미리 정해 둡니다.',
  tip: '확인 가능한 기준을 하나 넣어보세요. 화면은 직접 열어보고, 코드는 테스트를 실행할 수 있는 도구가 있어야 검증할 수 있습니다.',
  ko: `시작하기 전에 이 작업의 성공 여부를 확인할 수 있는 기준을 세 가지 이내로 정해 줘. 내가 지정한 기준을 우선해 줘.

초안을 실제로 검사한 뒤 가장 부족한 한 곳을 개선하고 같은 기준으로 다시 검사해 줘. 기준을 충족하거나 개선 폭이 미미하면 멈춰 줘. 수정은 최대 두 번까지 해 줘.

최종 결과와 함께 무엇을 검사했고 결과가 어떻게 바뀌었는지, 무엇은 확인하지 못했는지 따로 적어 줘.`,
  original: `Choose up to three testable success criteria, prioritizing any I specified. Check the draft against them, improve its weakest point and check again using the same criteria.

Stop when the criteria are met, gains are marginal, or you have made two revisions. Deliver the result, the checks you ran, before-and-after findings and anything you could not verify.`,
  input: {
    label: '작업과 성공 조건',
    placeholder: '어떤 결과가 나오면 성공인지 적어보세요.',
    example: '모바일 검색 화면을 개선해 줘. 화면 폭이 320px일 때도 검색 버튼과 입력한 내용이 겹치지 않아야 해.',
    position: 'before'
  }
}
