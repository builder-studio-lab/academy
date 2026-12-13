# 빌더스튜디오랩 아카데미 — 교육과정 전용 홈페이지

- 라이브: <https://builder-studio-lab.github.io/academy/>
- 이 저장소는 **교육과정(3단계) 전용**입니다. 외주 제작 스튜디오 홈페이지(`apoco211/builder-studio-lab`)와 내용·목적을 분리합니다.
  - 외주 견적표·가격표, 근무 스케줄·개인 사정은 이 페이지에 넣지 않습니다.
  - **강사 소개**에는 “현직 택시기사” 서사와 실명(전영우)을 씁니다 (2026-12-11 사용자 확정).
  - **파트너 수주·정산 2트랙 구조도(정산 허브·박팀장·3.3% 원천징수)** 는 공개 페이지에 올리지 않습니다 (2026-12-11 사용자 확정). 파일도 이 저장소에 두지 않습니다.

## 구조

```
index.html            한 페이지 랜딩 — 문제 → 페인포인트 → 해답 → 증거 순서
                      히어로(문제 제기) →
                      왜 막힐까(#pain, 3대 페인포인트) →
                      해답(#solution, 3가지 1:1 대응 + 비교표) →
                      무료 전자책(#ebook, 이메일 리드 → PDF 즉시 다운로드) →
                      0단계 안내영상(히어로) → 수업 전 준비(#setup, 피클·메타 뮤즈 + 원데이 사전 준비물 4종) →
                      8단계 제작·납품 흐름도(#flow) → AI 제작팀(토큰 90% 절약 도표 #team) →
                      3단계 교육 로드맵(#roadmap) → 원데이 vs 2주 실전 완성반(#curriculum) →
                      강사 증명(#instructor) → 실제 납품 미리보기(#proof) →
                      FAQ → 공지 → 알림 신청 폼
robots.txt            검색엔진·AI 크롤러 허용 (GPTBot·OAI-SearchBot·PerplexityBot·ClaudeBot 등)
sitemap.xml           사이트맵 (lastmod 2026-12-14)
llms.txt              AI 검색·답변 엔진(GEO/AEO)용 과정 요약 — 강점·교육 사다리(1~3단계)·AI 제작팀·8단계·FAQ
assets/og-cover.png   SNS·메신저 공유 카드 (1200×630, og:image · twitter:image)
assets/styles.css     스타일 (에메랄드 민트 톤 · 모바일 퍼스트 → 720px → 980px)
assets/app.js         공지 데이터 · 메뉴 · 영상 재생 · 도표 라이트박스 · 신청/전자책 폼 전송 · 스크롤 등장
assets/ebook-ai-team-guide.pdf  수강생용 무료 전자책 (6쪽, 《가짜 ‘쉽게 돈 버는 법’ 대신 내 손에 쥐는 진짜 무기》) — 2026-12-14에 6쪽 ‘오픈강의 안내’를 새 3단계(오픈강의 60~90분 → 원데이 → 2주 실전 완성반)로 교체
assets/roadmap-3stage.jpg   3단계 교육 로드맵 도표 (1단계 무료 오픈강의 60~90분 → 2단계 원데이 120~150분 → 3단계 2주 실전 완성반, 2026-12-14 3단계 개편판)
assets/pipeline-8step.jpg   8단계 외주 제작·납품 흐름도
assets/ai-team.png         AI 제작팀 & 토큰 90% 절약 구조도 (제작자 → 피클 → 코딩팀 4단 · 영상팀 · 고객응대팀)
assets/bsl-preview.png      실제 납품 사이트(빌더스튜디오랩 홈) 화면
assets/instructor.jpg       강사 프로필 사진
assets/intro.mp4      강의 안내 영상 (세로 1080×1920, 약 38초)
assets/poster.jpg     영상 포스터 (9:16)
assets/logo-mark-*.png, favicon*, icon-*.png, apple-touch-icon.png, manifest*.json  PWA 아이콘 세트
.github/              무료 AI 워커(@worker, @worker-pr) · @claude 워크플로
```

도표는 **탭/클릭하면 전체 화면 라이트박스**로 열립니다(`data-zoom` 속성이 붙은 버튼). 폰에서는 확대 상태로 시작하고,
`확대 / 전체 보기` 버튼이나 도표 탭으로 전환, 끌어서 이동할 수 있습니다.

## 자주 고치는 곳

| 바꾸고 싶은 것 | 위치 |
| --- | --- |
| 공지사항 글 | `assets/app.js` 상단 `NOTICES` 배열 (`pinned: true`가 맨 위·상단 띠에 노출) |
| 수업 전 준비(피클·뮤즈) 링크·초대 코드 | `index.html` `#setup` 섹션 (`data-copy` 값 = 복사되는 내용) |
| 비교표·해답 카드·단계 카드·강사 소개 문구 | `index.html` `#solution` · `#pain` · `#roadmap` · `#instructor` 섹션 |
| 도표 이미지 교체 | `index.html`의 `data-zoom` 경로 + `img src` (같은 파일명으로 덮어쓰면 마크업 수정 불필요) |
| 신청 폼 항목 | `index.html` `#apply` + `assets/app.js`의 payload |
| 색·여백 | `assets/styles.css` 맨 위 `:root` 변수 (`--brand: #059669`, `--brand-2: #0d9488`, `--brand-deep: #064e3b`) |
| 상담 채팅·전화 요청 위젯 문구 | `assets/consult-chat.config.js`의 `greeting`·`faq`·`keywords`·`callback` (엔진은 `assets/consult-chat.js`, 색은 `theme.accent`) |

공지사항은 나중에 구글 시트로 바꿀 수 있게 데이터와 렌더링을 분리해 두었습니다. `NOTICES`를 `fetch()` 결과로 바꾸면 화면 코드는 그대로 둘 수 있습니다.

## 신청 폼 연결

`assets/app.js`의 `ENDPOINT`는 기존 상담 폼 Apps Script(`bsl-consult-form`)입니다.
교육 신청과 무료 전자책 리드가 모두 같은 시트로 들어가며, `product`·`inquiryType`으로 구분합니다.

## 상담 채팅·전화 요청 위젯

외주 홈페이지와 **같은 엔진**(`assets/consult-chat.js` + `consult-chat.css`)을 쓰고, 이 사이트의 문구·질문·색만 `assets/consult-chat.config.js`에서 바꿔 끼웁니다.

- 흐름: ① 빠른 질문 자동 응답(수강료·일정·PC 없이·코딩·1~3단계 차이·준비물) → ② 채팅 문의(이름·연락처) → ③ 전화 상담 요청(번호·희망 시간대)
- 전송: 위 `ENDPOINT`(같은 Apps Script)로 보내며, `상담접수` 시트의 **희망 연락 방식** 칸에 `채팅 문의` / `전화요청`이 들어갑니다.
- 본문의 `채팅으로 바로 묻기` 버튼은 `data-consult-chat-open` 속성만 붙이면 동작합니다.


- `product`: `교육 · <과정명>` — 기존 `상담접수` 시트의 상품 칸에서 바로 구분됩니다.
- `inquiryType`: `교육/특강 신청` — 별도 칸을 쓰게 될 때를 위한 값입니다.
- `utm_source` / `utm_medium` / `utm_campaign`, `page`, `referrer`, `sid`(중복 방지)

무료 전자책 리드(`#ebook`)는 같은 엔드포인트로 다음 값을 보냅니다.

- `kind`: `ebook`, `inquiryType`: `전자책 리드`, `product`: `무료 전자책 · AI 제작팀 가이드`
- `contact`/`email`: 입력한 이메일, `name`: 이름(없으면 `전자책 신청자`)
- 전송에 실패하면 브라우저 `localStorage`(`bsl_academy_ebook_pending`)에 쌓아 두고 다음 방문 때 다시 보냅니다.
  다운로드 버튼은 전송 성공·실패와 관계없이 바로 노출됩니다.

## 작업 규칙

- `main`에 직접 푸시하지 않고 브랜치 → PR로 올리고, 병합은 승인 후에 합니다.
- 무료 AI 작업은 이슈에 `@worker`(답변) / `@worker-pr`(코드 수정 PR)을 적어 실행합니다.
- 무료 AI가 두 번 실패하거나 구조가 복잡한 변경은 `@claude` 또는 직접 처리로 올립니다.
- 교육 문구를 고칠 때는 메인 맥락문서의 **최우선 체크 기준(2대 소구점)** 과 **본질 메시지 4박자**를 먼저 확인합니다.

## 배포

GitHub Pages — `main` 브랜치 `/`(root) 배포. `.nojekyll`이 있어 `assets/` 폴더가 그대로 서빙됩니다.
