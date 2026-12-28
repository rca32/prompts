export default {
  order: 2,
  defaultLang: 'original',
  title: 'AI의 디자인 결정 들여다보기',
  category: '관찰',
  mode: '추가형',
  skills: ['복합 작업', '장기 맥락 유지'],
  source: 'Thariq (@trq212) · X',
  tags: ['디자인', '바이브코딩', '의사결정'],
  cover: 'balance.webp',
  description: 'AI가 구현하면서 어떤 디자인을 선택했고 어떤 대안을 고민했는지 물어보세요. 막연했던 취향을 구체적인 피드백으로 바꿀 수 있습니다.',
  tip: '구현을 요청하는 문장 끝에 덧붙이세요. 결과를 받으면 마음에 걸리는 선택을 하나 골라 “그 부분만 다른 대안으로 보여줘”라고 이어가세요.',
  original: `while implementing this, keep a running list of the taste and design decisions you run into that weren't in my prompt. Output them for me at the end, along with the other options you considered for each one.`,
  ko: `구현하는 동안 취향이나 디자인에 관해 직접 결정을 내릴 때마다 기록해 주세요. 내가 프롬프트에서 지정하지 않은 부분만 기록하세요. 작업이 끝나면 각 결정과 함께 그때 고려했던 다른 선택지도 정리해서 보여주세요.`,
  input: {
    label: '구현 요청',
    placeholder: 'AI에게 만들고 싶은 것을 설명해 보세요.',
    example: '여행 중 찍은 사진과 짧은 글을 날짜별로 모아 볼 수 있는 개인 여행 일지 페이지를 만들어줘.',
    position: 'before'
  }
}
