export default {
  order: 10,
  title: '설계부터 코드까지 한 계층씩 리뷰하기',
  category: '검증',
  mode: '독립형',
  skills: ['단계별 추론', '장기 맥락 유지', '도구 사용'],
  source: '@zevorn86488 · X',
  sourceUrl: 'https://x.com/zevorn86488/status/2137173419099902439',
  tags: ['코드리뷰', '아키텍처', '설계'],
  cover: 'maintenance.webp',
  description: '규모가 큰 프로젝트에서 어디부터 검토할지 정할 때 쓰세요. 전체 설계에서 출발해 각 계층이 맡은 책임과 실제 구현이 일치하는지 차례로 확인합니다.',
  tip: '첫 답변에서 검토 순서를 확인하세요. 계층의 경계가 모호하면 “결제 실패 시 재고를 복구할 책임은 어느 쪽에 있어?”처럼 구체적인 상황을 예로 들어 물어보세요. 경계에 합의한 뒤 다음 계층으로 넘어가세요.',
  ko: `아직 코드는 읽지 마세요. 현재 프로젝트의 전체 아키텍처를 바탕으로 설계부터 구현까지 한 계층씩 검토할 순서와 기준을 직접 정해 주세요.

한 번에 한 계층만 논의하세요. 각 계층의 원래 설계 의도를 확인하세요. 책임의 경계를 정할 때 어떤 장단점을 고려했는지도 살펴보세요. 하드코딩, 읽고 고치기 어려운 코드, 더 이상 쓰이지 않는 코드, 아키텍처가 점차 무너질 위험도 확인해 주세요. 제가 확인한 뒤에만 다음 계층으로 넘어가고, 코드의 세부 사항은 맨 마지막에 검토하세요.`,
  original: `Hold off on reading the code. Start with the project's high-level architecture and plan a layer-by-layer review. Set the order and criteria yourself, covering design first and implementation second.

Discuss one layer at a time. For each layer, check the original design intent and the trade-offs behind its boundaries. Look for hardcoding, messy code, dead code, and signs of architectural erosion. Wait for my confirmation before moving to the next layer. Review the code in detail last.`,
  zh: `先不看代码，结合当前项目从顶层架构视角，自行规划一套先设计、后实现的层层递进评审顺序与规则：每次只讨论一层，逐层核对设计初衷、边界取舍，以及硬编码、脏代码、死代码和架构腐化隐患，确认后再进入下一层，最后审查代码细节。`,
  input: {
    label: '프로젝트와 리뷰 범위',
    placeholder: '프로젝트의 구조와 집중해서 살펴볼 기능을 적어보세요.',
    example: '주문, 결제, 재고를 별도 서비스로 운영하는 쇼핑몰입니다. 주문 접수부터 결제 실패 시 재고 복구까지의 흐름을 검토해 주세요. 전체 구조는 docs/architecture.md에 있습니다.',
    position: 'before'
  }
}
