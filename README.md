# 빌더스튜디오랩 아카데미 — 교육과정 전용 홈페이지

- 라이브: <https://builder-studio-lab.github.io/academy/>
- 이 저장소는 **교육과정(0~3단계) 전용**입니다. 외주 제작 스튜디오 홈페이지(`apoco211/builder-studio-lab`)와 내용·목적을 분리합니다.
  - 외주 견적표·가격표, 직업·근무 형태·개인 사정 등은 이 페이지에 넣지 않습니다.

## 구조

```
index.html            한 페이지 랜딩 (히어로 · 공지 · 2대 소구점 · 4박자 · 4단계 로드맵 · 신청 폼 · FAQ)
assets/styles.css     스타일 (모바일 퍼스트 → 720px 태블릿 → 980px 데스크톱)
assets/app.js         공지 데이터 · 메뉴 · 영상 재생 · 신청 폼 전송 · 스크롤 등장
assets/intro.mp4      0단계 안내 영상 (세로 1080×1920, 약 38초)
assets/poster.jpg     영상 포스터 (9:16)
assets/logo-*.png     로고 마크 · 파비콘 · 애플터치아이콘
.github/              무료 AI 워커(@worker, @worker-pr) · @claude 워크플로 (Builder-a4u에서 바로 이어서 작업)
```

## 자주 고치는 곳

| 바꾸고 싶은 것 | 위치 |
| --- | --- |
| 공지사항 글 | `assets/app.js` 상단 `NOTICES` 배열 (`pinned: true`가 맨 위·상단 띠에 노출) |
| 2대 소구점·4박자 문구 | `index.html` `#why` 섹션 |
| 4단계 로드맵·원데이 포함/제외 범위 | `index.html` `#roadmap` 섹션 |
| 신청 폼 항목 | `index.html` `#apply` + `assets/app.js`의 payload |
| 색·여백 | `assets/styles.css` 맨 위 `:root` 변수 |

공지사항은 나중에 구글 시트로 바꿀 수 있게 데이터와 렌더링을 분리해 두었습니다. `NOTICES`를 `fetch()` 결과로 바꾸면 화면 코드는 그대로 둘 수 있습니다.

## 신청 폼 연결

`assets/app.js`의 `ENDPOINT`는 기존 상담 폼 Apps Script(`bsl-consult-form`)입니다.
교육 신청은 기존 시트와 섞이지 않도록 다음 값을 함께 보냅니다.

- `product`: `교육 · <과정명>` — 기존 `상담접수` 시트의 상품 칸에서 바로 구분됩니다.
- `inquiryType`: `교육/특강 신청` — 별도 칸을 쓰게 될 때를 위한 값입니다.
- `utm_source` / `utm_medium` / `utm_campaign`, `page`, `referrer`, `sid`(중복 방지)

## 작업 규칙

- `main`에 직접 푸시하지 않고 브랜치 → PR로 올리고, 병합은 승인 후에 합니다.
- 무료 AI 작업은 이슈에 `@worker`(답변) / `@worker-pr`(코드 수정 PR)을 적어 실행합니다.
  - 저장소 Settings → Actions → General 에서 **Workflow permissions: Read and write**, **Allow GitHub Actions to create and approve pull requests** 를 켜야 PR이 만들어집니다.
  - 무료 AI가 두 번 실패하거나 구조가 복잡한 변경은 `@claude` 또는 직접 처리로 올립니다.
- 교육 문구를 고칠 때는 메인 맥락문서의 **최우선 체크 기준(2대 소구점)** 과 **본질 메시지 4박자**를 먼저 확인합니다.

## 배포

GitHub Pages — `main` 브랜치 `/`(root) 배포. `.nojekyll`이 있어 `assets/` 폴더가 그대로 서빙됩니다.
