export default {
  order: 9,
  title: '어디서 본 듯한 결과물 다듬기',
  category: '자기 개선',
  mode: '독립형',
  skills: ['자율 검증', '멀티모달'],
  tags: ['글쓰기', '디자인', '편집'],
  cover: 'generic.webp',
  description: '제품 이름만 바꿔도 통하는 문구나 화면을 찾아냅니다. 독자가 실제로 겪는 상황을 담아 더 구체적으로 고쳐보세요.',
  tip: '독자와 목적을 적고 초안이나 화면을 함께 보내세요. 화면을 분석하려면 이미지 입력이 가능한 모델이 필요합니다. 텍스트만으로도 쓸 수 있어요.',
  ko: `아래 초안이나 첨부한 화면에서 다른 제품에도 그대로 붙일 수 있을 만큼 흔한 요소를 최대 세 개 찾아 줘. 각 요소가 독자의 행동에 어떤 도움이 되는지 살펴보고 유지할지, 덜어낼지, 구체화할지 정해 줘.

가장 큰 차이를 만들 한 곳을 직접 고쳐서 전후를 보여줘. 제공한 사실만 사용하고, 더 필요한 정보가 있으면 질문으로 남겨 줘.

독자와 초안:`,
  original: `Review the draft or screenshot. Find up to three elements that could fit almost any product. Explain how each helps the reader act and decide whether to keep, remove or make it more specific.

Revise the highest-impact element and show the before and after. Use only facts I supplied and ask for missing information.

Audience and draft:`,
  input: {
    label: '독자와 초안',
    placeholder: '누구에게 보여줄지와 수정할 글을 적어보세요.',
    example: '프리랜서용 청구서 앱입니다. 기한이 지난 청구서만 골라 보여줍니다. 첫 화면 문구는 “혁신적인 솔루션으로 업무의 미래를 경험하세요”입니다.',
    position: 'after'
  }
}
