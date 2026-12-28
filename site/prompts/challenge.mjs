export default {
  order: 4,
  title: '내 요청의 전제에 반론 구하기',
  category: '검증',
  mode: '추가형',
  skills: ['복합 작업', '자율 검증'],
  tags: ['반론', '전제', '의사결정'],
  cover: 'challenge.webp',
  description: '이미 해결책을 정해 놓고 질문했다면, 그 방법이 목적에 맞는지 함께 확인하세요. 더 간단한 대안을 놓치지 않게 도와줍니다.',
  tip: '목표와 지금 생각한 방법을 함께 적으세요. 반론을 뒷받침하는 증거가 실제 내 상황에도 적용되는지 확인하세요.',
  ko: `요청한 작업을 진행하면서 내가 제안한 방법이 목적에 맞는지 점검해 줘. 결과를 크게 좌우하는 전제 하나를 찾아, 이를 지지하거나 반박하는 근거를 구분해 줘.

더 간단한 대안이 있으면 효과와 비용을 같은 기준으로 비교해 줘. 확인할 수 없는 부분은 가정으로 표시하고 목적이나 작업 범위를 바꾸기 전에는 나에게 물어봐.`,
  original: `While doing the work, check whether my proposed method serves my goal. Identify one consequential assumption and separate supporting evidence from evidence against it.

If a simpler option exists, compare its impact and cost against mine on the same terms. Label unverified assumptions and ask me before changing the goal or scope.`,
  input: {
    label: '목표와 제안',
    placeholder: '목표와 어떤 방법을 생각 중인지 적어보세요.',
    example: '사내 문서를 더 빨리 찾을 수 있게 팀별 문서 분류를 3단계에서 5단계로 늘리는 개편안을 써 줘.',
    position: 'before'
  }
}
