# 타로 우체국 · 공식 웹사이트 (`@tarot.post.kr`)

따뜻한 크림 한지 배경(`#F6F1E7`) · 딥그린(`#18372C`) · 버건디(`#7A2433`) · 앤틱 골드(`#B5945B`) · 실링왁스 봉투 감성의 정적 단일 페이지 사이트입니다.
외부 빌드 도구 없이 `index.html` + `css/` + `js/` + `data/` + `assets/` 만으로 동작합니다.

- 배포 기준 URL: `https://555555788888.github.io/tarot-post-kr/`
- 폰트: **Jua** (Google Fonts CDN) + **NanumSquareRound** (jsDelivr CDN, `@kfonts/nanum-square-round@0.2.0`)
- 외부 API·키·비밀값 없음 (모든 리딩 데이터는 저장소 안에 내장)

## 파일 구조

```
tarot-post-site/
├─ index.html               페이지 (히어로 + 3개 섹션 + 푸터 + 모바일 하단 3탭)
├─ css/style.css            디자인·반응형·애니메이션 (모바일 ≤860px 하단 탭, ≤680px 단일 열)
├─ js/tarot-data.js         78장 풀덱 리딩 데이터(메이저 22 + 마이너 56) + 수트 배지 메타 + 엠블럼 SVG
├─ js/app.js                뽑기·Canvas 저장·띠별 운세·사연 우체통·스크롤 스파이
├─ data/zodiac.json         오늘의 띠별 운세 12종 × 12일 (2026-12-29 ~ 2027-01-09, 점수 97~65)
├─ data/config.json         인스타 주소·DM 링크·사연 외부 전송 설정·복사 템플릿
├─ assets/
│  ├─ og-image.png          1200×630 OG/Twitter 카드
│  ├─ favicon.svg · apple-touch-icon.png
│  ├─ cards/                78장 카드 그림 WebP 520×780 (major_00~21, wands/cups/swords/pentacles_01~14)
│  └─ tarot/                초기 연인·별·은둔자 일러스트 (480×720, 레거시)
├─ tools/make_assets.py     OG 이미지·아이콘·초기 카드 아트 재생성 스크립트 (배포에는 불필요)
├─ tools/make_cards.py      78장 카드 WebP 생성 스크립트 (원본 PNG → assets/cards)
├─ robots.txt · sitemap.xml · .nojekyll
```

## 기능

### 1) ✉️ 오늘의 편지 한 장 뽑기
- 실링왁스가 찍힌 봉투 3장(1·2·3) 중 하나를 탭하면 봉투가 뒤집히며 타로 카드 + 편지가 공개됩니다.
- 78장 풀덱: 메이저 아르카나 **22장** + 마이너 아르카나 **56장**(완드·컵·소드·펜타클 각 14장: 에이스~10, 시종·기사·여왕·왕).
  카드마다 `suit`·`suitKr`·`roman`·`en`·`kr`·`art`·`keywords`·`reality`(현실 팩폭) · `letter`(다정한 한 줄) 내장.
- 78장 모두 카드 그림(`assets/cards/*.webp`, 520×780)을 쓰고, 그림을 못 불러오면 수트 엠블럼 메달리온으로 폴백합니다.
- 편지지에 `메이저 / 완드 / 컵 / 소드 / 펜타클` 수트 배지와 `78장 중 오늘의 편지` 표시가 붙습니다.
- **다시 뽑기**: 방금 나온 카드를 제외한 78장 중에서 다시 뽑습니다.
- **결과 카드 저장하기**: HTML5 Canvas로 인스타 스토리용 **1080×1920 PNG**를 즉석 렌더링해 다운로드합니다. (78장 전부 지원)
  파일명 예: `타로우체국_오늘의편지_별_2026-12-30.png`.

### 2) 🐉 내 띠 오늘의 운세 찾기
- `data/zodiac.json`을 `fetch`해서 **오늘의 KST 날짜(`Asia/Seoul`)에 맞는 날**을 자동으로 표시합니다. 범위를 벗어나면 가장 가까운 날짜로 폴백합니다.
- 데이터 형식: `days[]` 배열, 각 날짜는 기존 하루 스키마 그대로 — `date`, `dateLabel`(예: `2026년 12월 30일 수요일`), `shortDate`(예: `12.30 수요일`), `hook`, `cta`, `items[]`.
  (`items` 각 항목: `rank`, `name`, `short`, `hanja`, `score`, `advice` — `short`는 `쥐·소·호랑이·토끼·용·뱀·말·양·원숭이·닭·개·돼지`)
- 날짜를 추가하려면 `days`에 하루치 객체를 더하면 되고, 예전 단일 날짜 형식(`items`가 루트)도 그대로 호환됩니다.

### 3) 📮 고민 사연 우체통
- 카테고리: 연애·재회 / 직장·진로 / 금전·소비 / 인간관계 / 기타, 닉네임(선택, 20자), 사연(필수, 600자).
- "우체통에 편지 넣기" → **Google Form(`formResponse`)으로 사연 전송** → 타로 우체국 운영 계정의 비공개 응답 스프레드시트에 자동 저장 → 실링왁스 봉인 애니메이션 피드백.
- 전송한 사연은 기기 `localStorage`(`tarot-post-sent-letters-v1`)의 **보낸 사연함**에도 함께 보관.
- 봉인 완료 화면에는 `새 사연 쓰기` 버튼과 `@tarot.post.kr 구경하기` 링크만 둡니다. (인스타 DM 전송 유도 멘트·버튼 없음)
- 보낸 사연함에서 사연별 삭제 가능.
- 구글 폼 전송 실패(12초 초과·네트워크 오류) 시에만 봉인 화면 아래 폴백 영역(`#seal-fallback`)에 `사연 복사`·`인스타그램 메시지 열기` 대안이 나타납니다.

#### Google Form 연결 (`data/config.json`)
- 응답 스프레드시트는 운영 계정만 볼 수 있는 **비공개**입니다(공유 링크 없음).
- `googleFormUrl`: 폼의 `formResponse` 주소, `googleFormFields`: 폼 공개 페이지 HTML의 `FB_PUBLIC_LOAD_DATA_`에서 읽은 `entry.*` ID.
- 폼 문항은 모두 텍스트형(분류·사연 필수, 닉네임 선택)이고 이메일 수집이 꺼져 있어 로그인 없이 익명 제출됩니다.
- `mode:'no-cors'`라 응답 내용은 읽지 못하고 요청이 끝나면 성공으로 간주합니다. 12초 안에 끝나지 않거나 네트워크 오류면 실패 안내(기기 보관 + 폴백 대안)로 바뀝니다.
- `endpoint` 또는 `googleFormUrl`이 비어 있으면 기기 보관 안내만 합니다.

## 로컬에서 보기 / 다시 검수하기

```bash
cd /workspace
python3 -m http.server 8765 --bind 127.0.0.1 --directory downloads/tarot-post-site &
# (같은 셸 호출 안에서)
export LD_LIBRARY_PATH=/workspace/.chromedeps
python3 downloads/tarot-post-site-qa/tools/qa_playwright.py   # 모바일 390×844 · 데스크톱 1440×900
python3 downloads/tarot-post-site-qa/tools/qa_all_cards.py    # 아르카나 22장 전체 순회
```
> 서버와 스크립트는 같은 셸 호출 안에서 실행해야 합니다(호출이 끝나면 백그라운드 프로세스가 정리됨).
> QA 결과물은 `downloads/tarot-post-site-qa/` 에 저장됩니다.

## GitHub Pages 배포 메모 (저장소 생성 후)

1. GitHub에서 공개 저장소 `tarot-post-kr` 생성 (Pickle GitHub 앱 토큰에는 `repo create` 권한이 없어 대표님 확인 후 진행).
2. 이 폴더(`downloads/tarot-post-site/`) 내용을 `main`에 푸시 → Settings → Pages → `main` / root.
3. `og:url`, `canonical`, `og:image`, `twitter:image`, `robots.txt`, `sitemap.xml`은 이미
   `https://555555788888.github.io/tarot-post-kr/` 기준의 절대 주소로 맞춰 두었습니다.
   (저장소·계정이 달라지면 `index.html` head의 5개 주소와 `robots.txt`·`sitemap.xml`만 바꾸면 됩니다.)
4. `.nojekyll` 포함되어 있어 그대로 정적 서빙됩니다.
