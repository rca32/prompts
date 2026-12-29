# Prompt Shelf

[나의 프롬프트 서재](https://prompt-shelf-rca32.sacredglobe4096.chatgpt.site)는 필요한 순간에 맞춰 질문을 고르고, 내 상황을 덧붙여 복사하는 개인용 사이트입니다. 링크가 있는 누구나 볼 수 있습니다.

카드에서 표시된 언어로 바로 복사하거나, 카드를 열고 언어를 선택해 내 입력과 함께 복사할 수 있습니다. 상세 화면에서 물음표를 누르면 활용 팁을 볼 수 있습니다. 검색창은 `/`로 열 수 있습니다.

검색어와 필터, 보기 방식, 더 보기로 펼친 범위, 선택한 언어와 모델은 주소에 반영됩니다. 북마크 목록과 기본 보기 방식은 브라우저에 저장됩니다. 직접 작성한 프롬프트 내용은 주소에 포함하지 않습니다.

[전략 가이드](https://prompt-shelf-rca32.sacredglobe4096.chatgpt.site/guide.html)는 모델별 전략과 비교 방법을 소개합니다. [내 프롬프트 만들기](https://prompt-shelf-rca32.sacredglobe4096.chatgpt.site/guide.html#builder)에서 모델을 선택하면 해당 모델을 위한 문장이 추가됩니다. 이 기능은 브라우저에서 한국어 문안을 조합합니다. 별도의 모델 호출은 없습니다.

## Codex로 추가하기

> 아래 프롬프트를 Prompt Shelf에 추가해 줘. 원문을 유지하고, 언제 쓰면 좋은지와 실제 입력 예시를 써 줘. 기존 항목과 겹치는 부분이 있으면 알려 줘. 빌드하고 Git에 커밋한 뒤 기존 Sites에 공개 상태로 재배포해 줘.

1. `site/prompts/`에 짧은 영문 소문자와 하이픈으로 이름을 붙인 `.mjs` 파일을 추가합니다. 파일 이름은 링크와 북마크에 쓰이므로 기존 이름은 유지합니다.
2. `five-steps.mjs` 또는 `questions.mjs`의 구조를 따릅니다. `original`은 영어, `ko`는 한국어 문안입니다. 영문이 기본일 때만 `defaultLang: 'original'`을 추가합니다. `description`은 어떤 판단을 도울지, `tip`은 결과를 받고 무엇을 해볼지 설명합니다. `source`는 출처가 확인될 때만 넣습니다.
3. `input.position`은 구현 요청처럼 입력을 앞에 둘 때 `before`, 고민을 뒤에 덧붙일 때 `after`입니다. 입력이 필요 없으면 `input`을 생략합니다. 예시는 실제 개인 정보가 없는 가상의 상황으로 작성합니다.
4. `cover`에는 `site/public/images/` 안에 있는 가로형 표지 파일 이름을 적습니다. 권장 비율은 2.7 대 1입니다. `category`와 `tags`는 검색에 포함됩니다. `order`가 작을수록 앞에 표시되며 생략하면 뒤로 갑니다.
5. `category`는 목적에 맞춰 사고법, 관찰, 발견, 검증, 자기 개선, 개인화 중 하나를 고릅니다. `mode`는 독립형, 추가형, 지속형 중 하나입니다. 추가형과 지속형은 조합기에 자동으로 나타나므로 본문을 작업 요청 뒤에 붙여도 자연스럽게 작성하세요. `skills`는 복합 작업, 장기 맥락 유지, 도구 사용, 자율 검증, 멀티모달, 단계별 추론 등 관련 능력을 배열로 적습니다.

## 빌드와 확인

Node.js 22 이상에서 별도 패키지 설치 없이 저장소 루트에서 실행합니다.

```sh
rtk node --check site/public/app.js
rtk node --check site/public/guide.js
rtk node --check site/public/clipboard.js
rtk node --check site/public/url.js
rtk node site/build.mjs
rtk python3 -m http.server 4173 --bind 127.0.0.1 --directory site/dist
```

[로컬 미리보기](http://127.0.0.1:4173/)에서 새 항목의 검색, 예시 입력, 언어별 복사 결과를 확인합니다. 빌드하면 `site/dist/`가 새로 생성됩니다. Git에는 소스와 이미지, 폰트만 기록합니다.

## 배포

기존 Sites 프로젝트 ID는 `site/.openai/hosting.json`에 있습니다. Sites 스킬로 같은 프로젝트의 소스 저장소를 별도 작업 폴더에 열고 최신 변경을 확인합니다. 이 저장소의 `site/` 내용이 Sites 저장소의 루트에 대응합니다. 변경 사항을 반영해 `rtk node build.mjs`로 다시 빌드하고 `dist/`를 패키징한 뒤 기존 공개 범위를 유지해 배포합니다. 로컬 Git 커밋만으로는 배포되지 않습니다.

서체는 [Pretendard](https://github.com/orioncactus/pretendard) 1.3.9를 사용합니다. [라이선스](site/public/fonts/LICENSE.txt)
