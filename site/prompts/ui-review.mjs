export default {
  order: 11,
  defaultLang: 'original',
  title: 'UI를 다듬는 40가지 기준',
  category: '검증',
  mode: '지속형',
  skills: ['멀티모달', '자율 검증', '도구 사용'],
  source: '@gwevans6 · X',
  sourceUrl: 'https://x.com/gwevans6/status/2135441238375489556',
  tags: ['UI', '디자인', '프론트엔드'],
  cover: 'balance.webp',
  description: 'AI가 만든 화면에서 불필요한 설명과 장식을 덜어내고, 배치와 상호작용을 점검하세요. 로딩 중 화면이 밀리거나 새로고침하면 필터가 풀리는 문제까지 살펴봅니다.',
  tip: '화면 구현 요청 뒤에 붙이거나 프로젝트 지침에 넣으세요. 결과를 받으면 좁은 화면에서 긴 목록을 펼쳐 보고, 필터를 적용한 주소를 새 탭에서 열어 같은 화면이 보이는지 확인하세요.',
  input: {
    label: '화면과 작업 요청',
    placeholder: '누가 어떤 일을 하는 화면인지, 무엇을 개선할지 적어보세요.',
    example: '고객 지원팀이 미처리 문의를 골라 담당자를 지정하는 화면을 다듬어 줘. 기존 디자인 시스템을 유지하고, 목록을 불러올 때와 문의가 한 건도 없을 때의 화면도 확인해 줘.',
    position: 'before'
  },
  original: `𝗧𝗲𝘅𝘁
- Delete all text the user can act without. Don't over-explain, especially with sublabels
- Use words customers understand, with one term per concept on every surface. Don't leak codebase details or tech jargon into the UI.
- Put helpful but secondary explanations in tooltips, not directly on the page as sublabels or walls of text
- Show each fact once per page
-  HTML inputs only need 1 label. Don't add a sublabel except when displaying an error code
- Write plain, literal copy. No slogans, cute headings, or "X, not Y" phrasing.
- Buttons name the exact action ("Create X", not "Submit").
- No eyebrow labels, zero-padded numbering ("01", "02"), or all caps.
- Never join words with separator characters (\`word · word\`, \`a | b\`). Use a layout that fits the content.

𝗟𝗲𝘀𝘀 𝗨𝗜

- Be as minimal as reasonably possible. A page shouldn't feel busy or overwhelm the user with text or busy UI
- Delete low-value data: unnecessary counts or timestamps, KPI tiles, and share bars, unless the user can act on them.
- Use the fewest borders possible, and never nest them.
- Never use a colored left border as an accent.
- Use a badge only for an exception the user must notice, never for the default case or plain metadata.
- Use color only for meaning.
- No glows, gradients, pulsing dots, or decorative icons.
- Never use \`IconSparkles\`. Pick an icon that matches the meaning.
- Hide a section that doesn't apply. Show an empty state with a CTA only when the user can add the missing data.

𝗟𝗮𝘆𝗼𝘂𝘁
- Use the proximity principle in all designs: related items sit close together, and larger gaps between groups give the page visual breaks.
- Put each control next to the thing it changes.
- Keep the main content above the fold on a 14-inch laptop, and check narrow widths.
- Give each view one dominant element.
- Use the shared page container. Inside it, use the available width before wrapping or truncating, and don't add extra max widths to text.
- Align items exactly, and give sibling controls the same size.
- No layout shift: reserve space for loading, hover, and selected states, and never change font weight on selection.

𝗕𝗲𝗵𝗮𝘃𝗶𝗼𝗿
- Make the full row clickable, with a cue that is visible before hover.
- Show a summary first, and cap long lists with "Show more".
- Use one skeleton that matches the final layout. Never chain skeletons or flash an empty state while loading.
- Use one filled primary button per view.
- Never nest modals. Find or propose a different mechanism.
- Keep tabs and filters in the URL so views are shareable and survive a refresh.

𝗖𝗼𝗻𝘀𝗶𝘀𝘁𝗲𝗻𝗰𝘆
- Reuse the existing component, and apply each change to all sibling pages.
- Keep pages simple but not bland, with one strong visual anchor.
- Show logos instead of words whenever possible for brands, dependencies, and integrations.
- Use monospace only for literal machine text (code, commands, IDs) and the existing button and badge themes. Dropdown and menu options use the body font.
- Draw charts with straight lines and square marks. Always show isolated points.

𝗣𝗮𝗽𝗲𝗿/𝗙𝗶𝗴𝗺𝗮/𝗦𝘂𝗯𝗳𝗿𝗮𝗺𝗲 𝗮𝗻𝗱 𝗽𝗿𝗼𝗰𝗲𝘀𝘀
- For a large redesign, draw about 3 structurally different options in the design tool, then wait for a choice before coding.
- Study Mobbin or an alternative to find inspiration and best practices.
- Critique your own screen, then delete more, before showing it.
- When removing UI, clean up any obsolete plumbing and zombie code wherever necessary.`,
  ko: `문구
- 사용자가 읽지 않아도 행동할 수 있는 문구는 모두 지워 주세요. 특히 보조 문구로 지나치게 설명하지 마세요.
- 고객이 이해하는 단어를 쓰고, 같은 개념은 모든 화면에서 같은 용어로 표현하세요. 내부 구현 방식이나 기술 용어를 화면에 노출하지 마세요.
- 도움이 되지만 부차적인 설명은 화면에 보조 문구나 긴 글로 늘어놓지 말고 툴팁에 담으세요.
- 같은 정보는 한 페이지에서 한 번만 보여 주세요.
- HTML 입력란에는 레이블을 하나만 붙이세요. 오류 코드를 표시할 때만 보조 문구를 추가하세요.
- 쉽고 직접적인 문장을 쓰세요. 광고 문구, 귀여운 제목, “Y가 아닌 X” 같은 대조 표현은 피하세요.
- 버튼에는 실제로 수행할 동작을 구체적으로 적으세요. 예를 들어 “제출” 대신 “프로젝트 만들기”를 쓰세요.
- 제목 위에 작은 분류 문구를 달거나, 번호 앞에 0을 붙이거나, 영문 전체를 대문자로 쓰지 마세요.
- 단어 사이에 ‘·’나 ‘|’ 같은 구분자를 넣지 마세요. 내용에 맞게 요소를 배치하세요.

화면 요소 줄이기
- 사용에 지장이 없는 한 최대한 단순하게 만드세요. 글이나 화면 요소가 많아 사용자가 부담을 느끼지 않도록 하세요.
- 건수, 날짜와 시각, 핵심 지표 카드, 공유 도구 모음을 살펴보세요. 사용자가 그 정보를 보고 취할 행동이 없다면 제거하세요.
- 테두리는 최소한으로 쓰고 테두리 안에 또 다른 테두리를 넣지 마세요.
- 강조를 위해 왼쪽에 색이 있는 테두리를 넣지 마세요.
- 배지는 사용자가 반드시 알아야 하는 예외에만 쓰세요. 기본 상태나 일반적인 부가 정보에는 쓰지 마세요.
- 색은 의미를 전달할 때만 쓰세요.
- 빛 번짐, 그라데이션, 맥박처럼 깜박이는 점, 장식용 아이콘은 쓰지 마세요.
- IconSparkles는 쓰지 마세요. 전달하려는 의미에 맞는 아이콘을 고르세요.
- 해당 사항이 없는 영역은 숨기세요. 사용자가 누락된 데이터를 직접 추가할 수 있을 때만 빈 화면에 추가 버튼을 보여 주세요.

배치
- 모든 화면에 근접성 원칙을 적용하세요. 관련 항목은 가까이 두고 그룹 사이는 넓게 띄워 구분하세요.
- 각 조작 요소는 변경 대상 바로 옆에 두세요.
- 14인치 노트북에서 스크롤 없이 주요 내용이 보이게 하고, 화면 폭이 좁을 때도 확인하세요.
- 각 화면에서 가장 눈에 띄는 요소는 하나만 두세요.
- 공통 페이지 컨테이너를 사용하세요. 줄을 바꾸거나 말줄임표를 쓰기 전에 가용 폭을 충분히 활용하고, 텍스트에 별도의 최대 너비를 지정하지 마세요.
- 항목을 정확히 정렬하고 같은 수준의 조작 요소는 크기를 맞추세요.
- 로딩 중이거나 포인터를 올리거나 항목을 선택해도 배치가 밀리지 않게 공간을 미리 확보하세요. 선택할 때 글자 굵기를 바꾸지 마세요.

동작
- 행 전체를 클릭할 수 있게 하고, 포인터를 올리기 전에도 클릭할 수 있다는 단서를 보여 주세요.
- 요약을 먼저 보여 주세요. 긴 목록은 일부만 표시하고 “더 보기”로 펼치게 하세요.
- 최종 배치와 일치하는 스켈레톤 화면 하나만 쓰세요. 로딩 중에 여러 스켈레톤을 차례로 보여 주거나 빈 화면을 잠깐 띄우지 마세요.
- 배경색을 채운 주요 버튼은 화면마다 하나만 두세요.
- 모달 위에 다른 모달을 띄우지 마세요. 다른 방법을 찾거나 제안하세요.
- 선택한 탭과 필터를 URL에 반영해 화면을 공유하거나 새로고침해도 그대로 유지되게 하세요.

일관성
- 기존 컴포넌트를 재사용하고 같은 구조의 페이지에도 변경 사항을 빠짐없이 적용하세요.
- 화면을 단순하게 유지하되 시선을 끄는 요소를 하나 두어 단조로움을 피하세요.
- 브랜드, 의존 라이브러리, 연동 서비스는 가능하면 이름 대신 로고로 표시하세요.
- 고정폭 글꼴은 코드, 명령어, ID처럼 기계가 직접 사용하는 문자열과 기존 버튼 및 배지 테마에만 쓰세요. 드롭다운과 메뉴 항목에는 본문 글꼴을 쓰세요.
- 차트는 직선과 정사각형 표식으로 그리세요. 다른 점과 연결되지 않은 데이터도 항상 표시하세요.

Paper, Figma, Subframe과 작업 절차
- 대규모 개편이라면 디자인 도구에서 구조가 서로 다른 시안을 세 가지 정도 그리세요. 사용자가 하나를 고를 때까지 기다린 뒤 구현을 시작하세요.
- Mobbin이나 비슷한 서비스에서 참고할 만한 아이디어와 모범 사례를 찾아보세요.
- 화면을 보여 주기 전에 직접 비판적으로 검토하고 불필요한 요소를 한 번 더 덜어내세요.
- UI를 제거할 때는 그에 연결된 처리 로직과 더 이상 실행되지 않는 코드도 필요한 곳마다 정리하세요.`
}
