# 작업 기록 (WORKLOG)

날짜별로 무엇을, 왜 바꿨는지 남긴다. 최신이 위.

---

## 2026-12-04 — 영어 화면 추가

- 사용자 요청: Loopin 사이트 전체에 한국어·영어 선택. 허브·게임에 이어 이 사이트도 넣음.
- `i18n.js`(새 파일): 고르는 순서는 `?lang=en|ko` → 저장한 선택(`loopin-lang`) → 브라우저 언어(한국어가 아니면 영어). 검색 로봇은 한국어. 메뉴에 🌐 버튼(휴대폰에서도 보임).
- 앱 영어 이름·설명은 `apps.js`의 각 앱 `en`에, 카테고리 이름은 `TAGS_EN`에. 필터 값(`tag`)은 한국어 그대로 두고 표시만 바꾼다.
- 미니앱 자체는 한국어라 영어 카드에 한국어 이름을 작게 함께 보여 주고, QR 창의 "토스에서 검색" 안내에도 한국어 이름을 그대로 쓴다. 앱 목록 설명에 "Toss is a Korean app, and these mini-apps are in Korean"을 넣었다.
- 지켜야 할 표현은 영어도 같게: 로또 "For fun · 19+ only", 두뇌 체크 "For fun · Not a medical diagnosis", 공식 사이트 아님 문구 유지, 안심 문구는 한국어와 같은 범위만.
- 메타 태그·공유 미리보기는 한국어 그대로. CSS·JS `?v=20261204a`.
- 점검: 데스크톱 1440·iPhone 13 × 한/영, 페이지 오류 없음, 가로 스크롤 없음, 영어 화면에 남은 한글은 의도한 한국어 앱 이름뿐.

---

## 2026-11-20 — 로고 파일 묶음(`assets/brand/`)

- 사용자 요청: 회사 로고 다운로드. 먼저 zip으로 전달하고, 사용자 요청으로 저장소에도 넣음([#20](https://github.com/Loopin-apps/loopin-apps.github.io/pull/20), 배포 11-20 15:05).
- 만든 파일(PNG는 투명 배경):
  - 글자 포함 로고 `loopin-wordmark-for-dark-bg.png`(흰 글자)·`-for-light-bg.png`(검정 글자) 1500×440
  - 마크만 `loopin-symbol-for-dark-bg(-1024.png/.svg)`(흰 점)·`-for-light-bg`(보라 점 `#7c3aed`, 흰 배경에서 흰 점이 안 보여서)
  - 앱 아이콘 `loopin-app-icon(-1024.png/.svg)`(어두운 둥근 사각형)
  - SNS 프로필 `loopin-profile-1080.png`(동그랗게 잘려도 로고가 온전히 보이게 여백)
  - 미리보기 `preview.png`
- 글자 포함 로고는 PNG만(SVG 글자는 폰트 없는 기기에서 다르게 보임).
- 생성 스크립트 `tools/make-brand.js`.

---

## 2026-11-20 — 개인 도메인 `apps.loopin.work` 연결 (완료)

- 사용자가 `loopin.work` 도메인을 구매(DNS는 **Cloudflare**). 사이트 주소를 하위 도메인 `apps.loopin.work`로.
- 저장소 쪽([#18](https://github.com/Loopin-apps/loopin-apps.github.io/pull/18), 배포 11-20 14:53): 루트에 `CNAME` 파일(`apps.loopin.work`), `index.html` 공유 미리보기 주소(`og:url`·`og:image`)를 새 주소로, `README.md`·`CLAUDE.md` 갱신. QR·링크 복사의 `?open=` 주소는 `location.origin`이라 자동으로 새 주소.
- 사용자 쪽(완료):
  1. Cloudflare DNS: **CNAME** `apps` → `loopin-apps.github.io`, **Proxy status: DNS only(회색 구름)**. 주황 구름(프록시)이면 GitHub이 HTTPS 인증서를 못 만들고 리디렉션 오류가 날 수 있음.
  2. GitHub 조직 Loopin-apps → Settings → Pages → **Verified domains: `loopin.work` Verified**(Cloudflare에 TXT 레코드 추가). 다른 계정이 이 도메인을 쓰지 못함.
  3. 저장소 Settings → Pages: Custom domain `apps.loopin.work` **DNS check successful**, **Enforce HTTPS 체크 완료**.
- 결과: **https://apps.loopin.work** 로 서비스. 예전 주소 `loopin-apps.github.io`는 새 주소로 자동 이동.
- 나중에 Cloudflare 프록시(주황 구름)를 쓰고 싶으면: GitHub HTTPS가 켜진 상태에서 주황 구름으로 바꾸고 Cloudflare SSL/TLS를 **Full**로. 지금은 회색 유지.
- 작업 환경에서는 외부 DNS 조회·사이트 접속이 막혀 실제 접속은 사용자 화면(GitHub Pages 설정 캡처)으로 확인함.

---

## 한눈에 보기 (2026-11-24 기준)

### 현재 상태
- **사이트**: https://apps.loopin.work (개인 도메인, HTTPS 적용. 예전 `loopin-apps.github.io`는 자동 이동. GitHub Pages, `main` 머지 시 자동 배포)
- **도메인**: `loopin.work`(DNS Cloudflare, `apps` CNAME은 회색 구름). GitHub 조직에서 도메인 인증 완료
- **저장소**: `Loopin-apps/loopin-apps.github.io` (GitHub 조직, public)
- **이름·로고**: Loopin / 열린 고리 + 점(∞ 모양은 쓰지 않음)
- **앱**: 15개, 모두 토스 공식 공유 링크로 연결(토스가 없으면 스토어로 이동)
- **화면 구성**: 인트로 → 첫 화면(폰 목업·도는 아이콘) → 흐르는 띠 → 안심 포인트 → 앱 목록(카테고리 필터) → 이용 방법 → 인기 앱 열기 → 하단(저작권·공식 아님 안내)
- **로고 파일**: `assets/brand/`(글자 포함 로고·마크·앱 아이콘·SNS 프로필, 어두운/밝은 배경용). 받는 곳: GitHub `assets/brand` 폴더 또는 `https://apps.loopin.work/assets/brand/<파일이름>`. 다시 만들기 `tools/make-brand.js`
- **공유 미리보기 이미지**: 사이트 1장 + 앱별 15장(`assets/og/`). 앱별 이미지는 앱 공유 링크에 아직 연결 안 됨
- **사이트에 넣지 않는 것**: 사업자 정보(상호·대표·등록번호·주소), 개인 계정 이름, 상표 문장

### 전체 PR과 배포 시각(KST)
| PR | 배포 | 내용 |
|---|---|---|
| [#1](https://github.com/Loopin-apps/loopin-apps.github.io/pull/1) | 11-13 11:04 | 실제 앱 15개(로고·링크·카테고리 4개), 모바일 목록형 카드, 이름 "매일앱" |
| [#2](https://github.com/Loopin-apps/loopin-apps.github.io/pull/2) | 11-13 11:23 | 화려한 애니메이션(`fx.js`/`fx.css`) |
| [#3](https://github.com/Loopin-apps/loopin-apps.github.io/pull/3) | 11-13 11:43 | 버벅임 1차 개선(화면 전체 흐림 필터·마우스 이동마다 스타일 재계산 제거) |
| [#4](https://github.com/Loopin-apps/loopin-apps.github.io/pull/4) | 11-13 11:51 | 하단에 상호·대표 추가(→ #7에서 제거) |
| [#5](https://github.com/Loopin-apps/loopin-apps.github.io/pull/5) | 11-13 11:58 | 사이트 이름 매일앱 → Loopin |
| [#6](https://github.com/Loopin-apps/loopin-apps.github.io/pull/6) | 11-13 12:35 | `WORKLOG.md`·`CLAUDE.md` 추가 |
| [#7](https://github.com/Loopin-apps/loopin-apps.github.io/pull/7) | 11-15 21:38 | 하단 사업자 정보 제거 |
| [#8](https://github.com/Loopin-apps/loopin-apps.github.io/pull/8) | 11-15 21:54 | 주소를 GitHub 조직(`loopin-apps.github.io`)으로 이전, 계정 이름 정리 |
| [#9](https://github.com/Loopin-apps/loopin-apps.github.io/pull/9) | 11-15 21:59 | WORKLOG 11-15 정리 |
| [#10](https://github.com/Loopin-apps/loopin-apps.github.io/pull/10) | 11-16 00:03 | 토스 미설치 시 링크 오류 해결 + 15개 앱 공식 공유 링크(`tossminiapp.com/s/...`) |
| [#11](https://github.com/Loopin-apps/loopin-apps.github.io/pull/11) | 11-16 17:11 | 공유 미리보기 이미지 16장, 편의성·안심 섹션, 오늘의 운세 "띠나 별자리" |
| [#12](https://github.com/Loopin-apps/loopin-apps.github.io/pull/12) | 11-16 17:15 | 안심 섹션 화면 깨짐(브라우저 캐시) 수정, 아이콘 색·간격, 문구 정리 |
| [#13](https://github.com/Loopin-apps/loopin-apps.github.io/pull/13) | 11-17 17:37 | 회사 로고 ∞ 적용(→ #15에서 교체) |
| [#14](https://github.com/Loopin-apps/loopin-apps.github.io/pull/14) | 11-17 17:42 | 하단 저작권 표시 `© 2026 Loopin. All rights reserved.` |
| [#15](https://github.com/Loopin-apps/loopin-apps.github.io/pull/15) | 11-18 11:36 | 로고 교체 ∞ → 열린 고리(같은 이름 회사와 겹침) |
| [#16](https://github.com/Loopin-apps/loopin-apps.github.io/pull/16) | 11-19 20:37 | 버벅임 2차 개선(반복 애니메이션 정리, 30 → 약 44.5fps) |
| [#17](https://github.com/Loopin-apps/loopin-apps.github.io/pull/17) | 11-19 20:42 | WORKLOG 한눈에 보기·방문 기록 검토 |
| [#18](https://github.com/Loopin-apps/loopin-apps.github.io/pull/18) | 11-20 14:53 | 개인 도메인 `apps.loopin.work` 연결(`CNAME`) |
| [#19](https://github.com/Loopin-apps/loopin-apps.github.io/pull/19) | 11-20 15:01 | WORKLOG 도메인 연결 완료 기록 |
| [#20](https://github.com/Loopin-apps/loopin-apps.github.io/pull/20) | 11-20 15:05 | 로고 파일 묶음 `assets/brand/` |

### 남은 일·후보
- **방문 기록(분석 도구) 붙이기** — 아래 2026-11-19 "방문 기록 검토" 참고. 사용자가 도구를 고르고 가입해야 진행.
- **새 주소 확인**: 휴대폰·PC에서 https://apps.loopin.work 접속, 카카오톡에 새 주소 공유 시 미리보기 이미지.
- **실기기 확인**: 휴대폰에서 앱 링크(특히 오늘의 타로 `fTtPUXu`, 코드가 7자), PC QR, 카카오톡 미리보기 이미지, 버벅임 체감.
- **앱별 미리보기 이미지를 앱 공유 링크에 연결**: `toss-inapp` 각 앱 공유 코드 수정 + 앱 업데이트 필요.
- **이름 상표 확인**: 같은 이름(LOOPIN)의 다른 회사가 있음. 키프리스에서 "Loopin"·"루핀" 9류·42류 등록 여부 확인 권장(미확인).
- **토스 안 노출 늘리기(콘솔, 사용자 작업)**: 핵심 지표(전환 지표) 등록, 등록 정보(주요 기능·상세 설명·스크린샷) 보강, 리뷰 요청 확대.
- **바깥 홍보 후보**: 네이버 블로그·카페, 카카오톡·밴드, 짧은 영상(로또 추첨기·오늘의 달). 앱별 홍보 문구 초안은 아직 안 씀.
- 작업 브랜치 `claude/tender-clarke-o5ux54`는 남겨 둠(원격 삭제가 작업 환경에서 막힘, 내용은 모두 `main`에 있음).

---

## 2026-11-19 — 방문 기록 검토(아직 적용 안 함)

- 질문: 사이트 접속 기록을 볼 수 있는가 → **지금은 볼 수 없음.** 분석 도구가 없고, GitHub Pages는 방문 통계를 주지 않음(저장소 Insights → Traffic은 저장소 페이지 방문만). 작업 환경에서 사이트에 접속도 막혀 있음.
- 지금 볼 수 있는 것: 앱인토스 콘솔 유입 경로의 외부 유입(`external_*`). 사이트에서 왔는지 카카오톡 공유에서 왔는지는 구분 안 됨.
- 후보:
  - **GoatCounter(추천)**: 무료, 쿠키 없음, 방문·유입 경로·기기 + **앱 카드별 클릭 수** 집계 가능. 개인·비영리 무료, 회사는 후원 권장 방식.
  - Cloudflare Web Analytics: 무료, 쿠키 없음, 카드 클릭은 못 셈.
  - Google Analytics: 가장 자세하지만 쿠키 사용 → 개인정보 처리 안내 필요, 사이트의 "개인정보를 모으지 않아요" 메시지와 어긋날 수 있음.
- 코드 준비 상태: `main.js`의 앱 열기에 `gtag` 이벤트(`open_app`) 자리만 있음. 도구가 정해지면 방문 기록·카드 클릭·"인기 앱 열기" 클릭을 붙일 예정.
- 다음 단계: 사용자가 도구를 고르고 가입해 사이트 코드를 알려 주면 적용.

---

## 2026-11-19 — 버벅임 2차 개선

- 사용자: "살짝 버벅이는 것 같아".
- 측정 방법: iPhone 13 화면 + CPU 4배 느리게(중급 휴대폰 수준) + 스크롤, 크롬 기록(trace)으로 그리기·스타일 계산 시간 측정.
- 원인 찾기: 효과를 하나씩 끄면 차이가 작았고, **화면 밖에서도 계속 도는 작은 반복 애니메이션 여러 개가 쌓인 것**이 원인. 반복 애니메이션 전부 끄면 30 → 40fps, 효과 전부 끄면 60fps.
- 바꾼 것(겉모습은 거의 그대로):
  - 버튼·첫 화면 바뀌는 단어의 그라디언트가 계속 흐르던 것 → 고정 그라디언트
  - 섹션 제목에 빛이 지나가던 것(스크롤 중 글자를 2.4초씩 다시 그림, 그리기 시간의 약 1/3) → 고정 그라디언트
  - 앱 카드 아이콘 15개가 계속 둥실거리던 것 제거(마우스를 올리면 기울기·확대는 유지)
  - 카드 테두리 회전 → 고정 그라디언트 테두리
  - 스크롤 등장·제목 글자 등장의 흐림(blur) 제거 → 위로 떠오르며 나타나는 것만
  - 초록 점 깜빡임: box-shadow → transform·opacity
  - 화면 밖이면 멈춤: 첫 화면 폰·궤도, 흐르는 띠, 마지막 영역의 떠오르는 아이콘
  - 휴대폰: 도는 아이콘 10 → 7개, 별 개수 절반, 별 그리기 초당 30 → 20번
- 결과(같은 조건): **30 → 약 44.5fps(+48%)**, 그리기 시간 200 → 128ms/초, 스타일 계산 200 → 114ms/초.
- CSS·JS 버전 `?v=20261119a`. `CLAUDE.md` 성능 규칙에 "반복 애니메이션 최소화" 추가.

---

## 2026-11-18 — 로고 교체(∞ → 열린 고리)

- 이유: 같은 이름(LOOPIN)의 다른 회사(인스타그램 `_loop_in_`, 커뮤니티 플랫폼)가 "oo"를 ∞로 바꾼 로고를 이미 씀. 우리 ∞ 로고와 겹쳐서 교체.
- 2차 시안 3개(1 열린 고리 / 2 궤도 / 3 앱 타일) 중 사용자가 **1안** 선택. 글자는 그냥 "Loopin"(oo 치환 없음).
- 모양: 오른쪽 위가 약 60° 열린 고리 + 그 틈에 흰 점. 사이트 그라디언트 그대로.
- 적용: 인트로(고리가 그려진 뒤 점이 바깥에서 튀어 들어옴), 상단 메뉴, 파비콘, 공유 미리보기 16장, 원본 `assets/logo.svg`·`assets/favicon.svg`.
- `CLAUDE.md`에 "∞ 모양·oo 치환 표기 금지" 추가. CSS·JS 버전 `?v=20261118a`.
- **남은 위험**: 이름도 같음. 키프리스(KIPRIS)에서 "Loopin"·"루핀"의 9류·42류 상표 등록 여부 확인을 사용자에게 권함(미확인).

---

## 2026-11-17 — 하단 저작권 문구

- 사용자 요청: 가장 아래에 일반적인 저작권 표시 추가.
- `© <올해> Loopin. All rights reserved.` (연도는 `main.js`가 올해로 채움, 기본값 2026)
- 상표 표시 문장("토스(Toss)는 ㈜비바리퍼블리카의 상표예요.")도 넣었다가 사용자 요청으로 뺌.
- 사업자 정보(상호·대표·등록번호 등)는 `CLAUDE.md` 규칙대로 넣지 않음.
- CSS 버전 `?v=20261117b`.

---

## 2026-11-17 — 회사 로고(∞) 적용

- 사용자 요청: 로딩(인트로) 이미지를 회사 로고로.
- 시안 3개(A 끊긴 고리+점 / B 무한 고리 ∞ / C 앱 아이콘형 타일) 중 사용자가 **B** 선택. Loopin(loop) → 반복해서 쓰는 앱이라는 뜻.
- 모양: 렘니스케이트(∞) 곡선, 사이트와 같은 파랑→보라→분홍→하늘색 그라디언트.
- 적용한 곳:
  - **인트로**: 무지개 구슬 대신 ∞가 선으로 그려지고(0.9초) 흰 빛이 고리를 따라 한 바퀴 돈 뒤 "Loopin" 글자가 나옴.
  - **상단 메뉴**: 무지개 점 → 작은 ∞.
  - **파비콘**: ✨ 이모지 → `assets/favicon.svg`(어두운 둥근 사각형 + ∞).
  - **공유 미리보기 이미지**: 오른쪽 아래 표시 → ∞ + Loopin. 16장 다시 생성.
  - 원본 파일 `assets/logo.svg`(투명 배경).
- CSS·JS 버전 `?v=20261117a`로 올림.

---

## 2026-11-16 — 안심 섹션 화면 깨짐 수정

- 사용자 휴대폰(네이버 앱 브라우저) 화면에서 새 `#why` 섹션의 카드 배경·아이콘 색·간격이 전혀 적용되지 않음. 글자는 새 내용이라 **HTML은 새 것, `style.css`는 브라우저에 저장된 옛 것**으로 판단.
- 해결: `index.html`에서 CSS·JS 주소에 버전을 붙임(`?v=20261116b`). 이후 CSS·JS를 고치면 버전을 올림(`CLAUDE.md`에 규칙 추가).
- 아이콘 배경 그라디언트를 HTML에 직접 넣어 스타일 파일이 늦게 와도 색이 보이게 함.
- 사용자 요청: 안내 문구에서 다녀왔어(위치 좌표를 OpenStreetMap에 보냄) 문장 삭제, 항목 간 간격 확대(16·12px → 20px).

---

## 2026-11-16 — 편의성·안심 강조

- 사용자 요청: 사용자 편의성(바로 쓰기)과 "데이터를 서버에 저장하지 않아 안심"을 사이트 전체에 반영.
- **먼저 앱 코드로 사실 확인**(`toss-inapp` 15개 앱):
  - 로그인·회원가입 없음, 자체 서버 없음. 기록은 모두 휴대폰 `localStorage`.
  - 바깥으로 나가는 요청은 두 곳뿐: **다녀왔어**는 장소의 대략적인 주소를 찾을 때 위치 좌표를 OpenStreetMap(Nominatim)에 보냄. **로또 추첨기**는 공개 당첨번호를 내려받기만 함.
  - 그래서 "아무 데이터도 밖으로 안 나감"·"보안 걱정 없음" 같은 단정 대신, 사실인 문장만 쓰고 예외는 작은 글씨로 밝힘.
- 바뀐 곳:
  - 첫 화면 설명: "설치·회원가입 없이 토스에서 바로 열리고, 내 기록은 휴대폰에만 저장돼요."
  - 바뀌는 문구: 바로 실행 → 가입 없이 → 설치 없이
  - 숫자 3개: 운영 중인 앱 15 / 설치·가입 시간 0초 / 기록을 모으는 서버 0개
  - 새 섹션 `#why` "쉽고, 가볍고, 안심돼요"(앱 목록 위): 설치 없이 바로 / 회원가입·로그인 없음 / 기록은 내 휴대폰에만 / 개인정보를 모으지 않아요 + 작은 안내(기기 변경 시 기록 안 옮겨짐, 다녀왔어 예외). 메뉴에 "안심 포인트" 추가.
  - 이용 방법 2단계: "설치도, 회원가입도 필요 없어요."
  - 탭 제목·공유 미리보기 문구: "Loopin — 설치·가입 없이 바로 여는 토스 미니앱", 설명 "설치·회원가입 없이 토스에서 바로 열고, 기록은 내 휴대폰에만 저장돼요."
  - 미리보기 이미지: 사이트 이미지 문구와 앱별 이미지의 상단 칩("설치·가입 없이 토스에서 바로")을 바꿔 다시 생성.
- `CLAUDE.md`에 "편의성·안심 문구는 확인된 사실만" 규칙 추가.

---

## 2026-11-16 — 공유 미리보기 이미지

- 배경: 사용자 유입 방안 검토. 토스 안 노출(핵심 지표 등록·등록 정보 보강·리뷰)이 효과가 가장 크고, 바깥 채널은 첫 사용자 모으기 용도. 그중 바로 할 수 있는 것으로 공유 미리보기 이미지부터 진행.
- 그동안 이미지를 올릴 https 주소가 없어 공유 링크에 미리보기 이미지를 못 넣었음(`toss-inapp/docs/new-app-playbook.md` §8). 이제 이 사이트가 그 주소 역할을 함.
- 만든 것 (`assets/og/`, 1200×630 JPG, 장당 약 60~100KB):
  - `site.jpg`: 사이트 대표 이미지(첫 화면 문구 + 앱 아이콘 15개). `index.html`에 `og:image`·`twitter:card` 연결.
  - 앱별 15장(`<toss-inapp 폴더명>.jpg`): 원본 600px 로고, 앱 이름·설명, "토스에서 바로 써보기" 버튼 모양, 앱 색. 로또 추첨기·두뇌 체크는 카드와 같은 안내 배지 포함.
- 생성 스크립트 `tools/make-og.js`: `apps.js`를 읽어 만들므로 앱을 추가·수정하면 다시 실행.
- **앱별 이미지는 아직 어디에도 연결 안 됨.** 앱 공유 링크에 붙이려면 `toss-inapp` 각 앱의 공유 코드에 이미지 주소(`https://loopin-apps.github.io/assets/og/<폴더명>.jpg`)를 넘기고 앱을 업데이트해야 함. 공식 문서상 미리보기 이미지는 토스 Android 5.240.0·iOS 5.239.0 이상에서 보임.
- 확인하지 못한 것: 카카오톡에 사이트 주소를 보냈을 때 이미지가 실제로 뜨는지(예전에 이미지 없이 공유한 적이 있으면 카카오 캐시 때문에 [카카오 공유 디버거](https://developers.kakao.com/tool/debugger/sharing)에서 초기화 필요).

---

## 2026-11-15 — 토스가 없을 때 링크 오류 해결

- 문제: 카드를 누르면 `intoss://` 주소로 바로 이동해서, 토스가 없는 휴대폰에서는 브라우저 오류가 남(아이폰 Safari는 "주소가 유효하지 않음").
- 해결(`main.js`):
  - **Android**: `intent://` 주소로 바꿈. 토스가 있으면 열리고, 없으면 Play 스토어로 자동 이동.
  - **iPhone**: 앱 주소의 오류 팝업 자체는 막을 수 없음. 1.8초 뒤에도 페이지가 그대로면 "토스에서 열기 / 토스 설치하기" 안내 창을 띄움.
  - **PC QR·링크 복사**: `intoss://` 대신 `https://loopin-apps.github.io/?open=<appName>`. 휴대폰 카메라가 언제나 열 수 있고, 열면 같은 안내 창이 뜸.
  - PC 창의 "그래도 열기" 버튼은 PC에 토스가 없어 의미가 없어서 뺌.
- 같이 고친 것: 안내 창 배경의 `backdrop-filter`를 단색으로 바꿈(`CLAUDE.md` 성능 규칙).
- 조사: 앱인토스 공식 공유 링크(`getTossShareLink`·`Share.createLink`, `https://minion.toss.im/...`)는 토스가 없으면 스토어로 보내 줌. 콘솔에서 따로 발급받는 기능은 찾지 못했고, 앱 안 공유 버튼으로만 만들 수 있음. 앱별로 받아 `apps.js`의 `link`에 넣으면 아이폰 오류 팝업도 사라짐(아직 안 함).
- 확인: 헤드리스 브라우저로 iPhone(안내 창 표시), Android(`intent://` 주소와 Play 스토어 링크), PC(복사되는 주소, 버튼 표시) 흐름. **실제 휴대폰에서는 아직 확인하지 못함.**
- **이어서: 공식 공유 링크 적용.** 사용자가 15개 앱 모두의 공유 링크(`https://tossminiapp.com/s/<코드>`, 각 앱 안 공유 버튼으로 생성)를 받아 줘서 `apps.js`의 `link`에 넣음. 이제 휴대폰은 이 링크로 바로 이동하고, PC QR·링크 복사도 이 링크를 씀. 위의 `intent://`·안내 창 처리는 `link`가 비어 있는 앱에만 쓰이는 예비 수단으로 남김.
  - 오늘의 타로 링크(`fTtPUXu`)만 코드가 7자(나머지는 8자)라 복사 중 한 글자가 빠졌을 수 있음. 실기기에서 확인 필요.
  - 이 작업 환경에서는 `tossminiapp.com`에 접속이 막혀 링크가 실제로 열리는지는 확인하지 못함.

---

## 2026-11-15 — 사업자 정보 제거, 주소를 GitHub 조직으로 이전

### 결과
- **사이트 주소**: https://loopin-apps.github.io (개인 계정 이름이 들어간 주소에서 변경)
- **저장소**: `Loopin-apps/loopin-apps.github.io` (GitHub 조직 소유, public)
- **하단**: "이 사이트는 토스(비바리퍼블리카)의 공식 사이트가 아니에요." 한 줄만 남음
- 사이트·문서의 현재 파일에는 개인 계정 이름과 사업자 정보가 없음

### 진행 순서
| PR | 내용 | 배포 (KST) |
|---|---|---|
| [#7](https://github.com/Loopin-apps/loopin-apps.github.io/pull/7) | 하단 상호·대표 줄과 운영 주체 문구 삭제, 문서에서 이름 정리 | 21:38 |
| (사용자 작업) | 무료 GitHub 조직 `Loopin-apps` 생성 → 저장소 Transfer → 이름을 `loopin-apps.github.io`로 변경 | — |
| (사용자 작업) | 조직에 Claude GitHub 앱 설치(설치 전에는 푸시가 403으로 거절됨) | — |
| [#8](https://github.com/Loopin-apps/loopin-apps.github.io/pull/8) | 사이트·문서의 예전 주소와 계정 이름을 새 주소로 정리. 조직 이전 후 첫 배포 | 21:54 |

### 결정과 이유
- **사업자 정보 완전히 제거**: 11-13에 상호·대표만 넣었던 것을 사용자 요청으로 모두 뺌. 상호가 들어간 "○○이 운영하며"도 삭제. 토스 공식 사이트가 아니라는 문구는 정책상 유지.
  - `apps.js`의 `company`·`ceo`와 관련 CSS도 삭제. 다시 넣으려면 2026-11-13 PR #4 참고.
  - `WORKLOG.md`도 사이트 주소로 누구나 열 수 있어서(`/WORKLOG.md`) 이름을 지움.
- **주소에서 개인 이름 감추기**: 세 가지 방법을 비교함.
  1. GitHub 조직(무료) → **선택**. 비용 없고 배포 방식이 그대로이며 개인 계정과 회사 사이트가 분리됨.
  2. 개인 도메인(연 1~2만 원) → 나중에 회사 사이트로 제대로 쓸 때 1번과 함께 고려.
  3. 다른 무료 호스팅(Cloudflare Pages·Netlify·Vercel) → 배포 설정을 새로 해야 해서 보류.
- **규칙 추가**(`CLAUDE.md`): 사이트·문서·커밋 메시지·PR에 개인 계정 이름을 쓰지 않는다. 사업자 정보는 사이트에 넣지 않는다.

### 알아 둘 것
- **예전 주소**(개인 계정의 github.io)는 새 주소로 자동 연결되지 않고 404가 뜸. 이미 공유한 링크는 새 주소로 다시 공유해야 함.
- **Transfer는 이동이지 복사가 아님**: 개인 계정에 예전 저장소 사본은 남아 있지 않음.
- **예전 저장소 주소의 자동 이동**: 개인 계정의 예전 저장소 주소로 들어오면 GitHub이 조직 저장소로 보내 줌. 이 연결을 끊으려면 개인 계정에 같은 이름의 빈 저장소를 만들면 됨(Pages는 켜지 않고 비공개로). 아직 하지 않음.
- **남는 개인 계정 흔적**: 커밋 작성자 표시, 예전 커밋 기록(상호·대표 이름 포함), GitHub 배포 기록의 실행자. 사이트 화면에는 보이지 않음.
- 저장소를 옮긴 직후에는 배포가 새로 돌지 않았고, 다음 머지(#8)에서 새 주소로 첫 배포가 됨.

### 하지 않은 것
- 작업 브랜치 `claude/tender-clarke-o5ux54` 삭제: 작업 환경에서 원격 브랜치 삭제가 막혀 실패. 내용은 모두 `main`에 들어가 있어 사용자가 남겨 두기로 함. 다음 작업 때 `main` 기준으로 다시 맞춰 이어 씀.

---

## 2026-11-13 — 사이트 첫 제작부터 Loopin 이름 변경까지

### 결과
- **사이트 주소**: https://loopin-apps.github.io (2026-11-15에 조직으로 옮김, 처음엔 개인 계정 주소)
- **저장소**: `Loopin-apps/loopin-apps.github.io` (public, 처음엔 개인 계정의 `website`)
- **배포**: GitHub Pages, `main` 브랜치 `/ (root)`. `main`에 머지하면 1~2분 뒤 자동 배포
- **사이트 이름**: Loopin (매일앱 → Loopin)
- **수록 앱**: 앱인토스 미니앱 15개 (`toss-inapp` 저장소 기준)

### 진행 순서
| PR | 내용 | 배포 (KST) |
|---|---|---|
| (첫 커밋, `main` 시작점) | 정적 사이트 뼈대 + 예시 앱 6개 | — |
| [#1](https://github.com/Loopin-apps/loopin-apps.github.io/pull/1) | 실제 앱 15개(로고·`intoss://` 링크·카테고리 4개), 모바일 목록형 카드, 이름 "매일앱" | 11:04 |
| [#2](https://github.com/Loopin-apps/loopin-apps.github.io/pull/2) | 화려한 애니메이션(`fx.js`/`fx.css`) | 11:23 |
| [#3](https://github.com/Loopin-apps/loopin-apps.github.io/pull/3) | 버벅임 개선(흐림 필터·스타일 재계산 제거) | 11:43 |
| [#4](https://github.com/Loopin-apps/loopin-apps.github.io/pull/4) | 하단에 상호·대표 추가, 하단 문구 정리 | 11:51 |
| [#5](https://github.com/Loopin-apps/loopin-apps.github.io/pull/5) | 사이트 이름 매일앱 → Loopin | 11:58 |

### 결정과 이유
- **정적 사이트(HTML/CSS/JS, 빌드 없음)**: GitHub Pages에 바로 올릴 수 있고, 앱 목록은 `apps.js` 하나만 고치면 되게 하려고.
- **수록 앱 15개**: `toss-inapp`에서 출시된 앱만. 불멍(`bonfire`)·소원 풍등(`wish-lantern`)은 화면 코드가 없는 빈 폴더라 제외.
- **앱 정보 출처**:
  - 이름: 각 앱 `src/services/shareService.ts`의 `APP_TITLE` (토스 검색 이름과 같게)
  - 설명: 각 앱 `PRD.md`의 "한 줄 정의"를 다듬음
  - 아이콘: 각 앱 `assets/logo.png`를 192px로 줄여 `assets/icons/<폴더명>.png`
  - 링크: `intoss://<appName>` (앱 공유 코드 `Share.createLink({ path: 'intoss://<appName>' })`와 같은 형식)
- **"우리 궁합"(wechemi)은 이름 추정**: 저장소에 `APP_TITLE`이 없어 홈 화면 문구로 정함. 콘솔 등록 이름과 다르면 `apps.js`에서 고칠 것.
- **링크가 안 열릴 때 대비**: 모바일은 1.6초 뒤에도 페이지가 보이면 "토스 앱에서 '앱 이름' 검색" 안내. PC는 QR 창에 같은 안내.
- **정책 반영** (`toss-inapp/docs/new-app-playbook.md` §8):
  - 외부 사이트에서 "토스 미니앱", "토스에서 ~ 써보기" 표현은 가능. "토스 공식 파트너"류 표현은 금지 → 하단에 "토스(비바리퍼블리카)의 공식 사이트가 아니에요".
  - 로또 추첨기 카드에 "재미용 · 만 19세 이상", 두뇌 체크 카드에 "의학적 진단이 아니에요" 배지(하단의 같은 문장은 #4에서 삭제, 카드 배지는 유지).
  - "100% 무료" 문구는 오늘의 운세에 유료 결제가 있어 "매일 새로 바뀌는 콘텐츠"로 바꿈.
- **사업자 정보는 상호·대표만 공개**: 사업자등록번호·주소(집 주소)·생년월일·연락처는 사용자가 넣지 않기로 함. 사업자등록증 사진은 읽기만 했고 저장소에 올리지 않음.
  - 나중에 사이트에서 직접 판매(통신판매)를 하면 사업자등록번호·주소·통신판매업 신고번호 표시가 필요해짐.
- **이름 변경**: "MY APPS" → "매일앱" → "Loopin"(회사명). 탭 제목 뒤 설명 "매일 여는 토스 미니앱 모음"은 유지.

### 성능 개선 기록 (#3)
"좀 버벅거린다"는 피드백 → 원인과 수치:

| 측정 (같은 헤드리스 환경, 마우스 이동 + 스크롤) | 전 | 후 |
|---|---|---|
| 초당 프레임 | 11.7 | 29.2 |
| 프레임당 작업 시간 | 11.2ms | 6.2ms |
| 프레임당 스타일 재계산 | 4.6ms | 1.2ms |

GPU 없는 환경이라 절대값보다 상대 개선으로 볼 것.

원인과 해결:
1. 배경 오로라: 화면 전체 `filter: blur(90px)` + `mix-blend-mode` + 마우스 이동마다 위치 변경 → 미리 흐린 `radial-gradient` + transform 애니메이션만. 마우스 시차는 제거.
2. 커서 빛: `body`에 CSS 변수(`--mx`)를 쓰던 것 → 마우스 이동마다 페이지 전체 스타일 재계산. 빛 요소의 transform만 직접 변경.
3. 네비·고스트 버튼 `backdrop-filter` → 뒤의 별 캔버스가 움직여 매 프레임 재계산. 반투명 단색으로.
4. 그 외: 노이즈 애니메이션 정지, 버튼 번짐 빛 애니메이션 제거, 도는 아이콘의 매 프레임 blur 제거, 별 캔버스 30fps·해상도 1배·최대 140개, 커서 링·폰 기울기·도는 아이콘은 멈추거나 화면 밖이면 계산 중지.

**앞으로 효과를 추가할 때 피할 것**: 화면 전체 크기 요소의 `filter: blur`/`backdrop-filter`/`mix-blend-mode`, `body`·`html`에 자주 바뀌는 CSS 변수, 계속 도는 `requestAnimationFrame` 루프(멈추면 쉬게), `left`/`top` 애니메이션(대신 `transform`).

### 겪은 문제와 해결
- **GitHub Pages가 유료로 보임**: 비공개 저장소라서. 저장소를 public으로 바꿔 해결(비공개 유지가 필요하면 Cloudflare Pages 무료).
- **주소에 `/webpage/`가 붙음**: 저장소 이름이 `계정명.github.io`가 아니면 `/저장소이름/`이 붙음. 이름을 정확히 `<계정명>.github.io`로 바꾸고 Pages를 다시 켜서 해결(unpublish 했다면 Pages를 꼭 다시 켜야 함).
- **`main` 브랜치가 없었음**: 첫 커밋(`c6493ec`)을 `main`으로 만들고 그 뒤를 PR로 머지.
- **제목 글자 사이 간격이 벌어짐**: 글자 쪼개기 효과가 줄 사이 공백까지 글자로 감싸서. 공백만 있는 텍스트는 건너뛰게 수정.
- **하단 연도 줄 삭제 시 스크립트 오류 위험**: `#year` 요소가 없어지면 `main.js`가 멈춤 → 요소가 있을 때만 연도를 넣게 수정.

### 아직 확인 못 한 것 (실기기에서 확인 필요)
- 휴대폰에서 카드를 누르면 `intoss://` 링크로 토스 앱이 열리는지
- PC의 QR(`intoss://` 링크)을 휴대폰 카메라로 찍었을 때 토스로 연결되는지
  - 안 되면 콘솔에서 받은 `https` 공유 링크를 `apps.js`의 `link`에 넣으면 그 링크가 우선 쓰임
- 실제 PC·휴대폰(GPU 있음)에서 애니메이션이 부드러운지
- "우리 궁합"이 콘솔 등록 이름과 같은지
- 카카오톡 링크 미리보기에 예전 이름이 보이면 [카카오 공유 디버거](https://developers.kakao.com/tool/debugger/sharing)에서 캐시 초기화

### 다음에 해볼 만한 것
- Google Analytics(gtag) 연결 → `open_app` 이벤트로 앱별 클릭 수 집계 (코드는 준비됨)
- 앱별 OG 이미지(공유 미리보기 이미지) 추가
- 새 앱 출시 시 `apps.js`에 추가 + `assets/icons/`에 로고

## 2026-12-02 — 검색 등록 파일(robots.txt·sitemap.xml)

- Google Search Console·네이버 서치어드바이저 등록 준비. 검색 로봇을 모두 허용하는 `robots.txt`(사이트맵 위치 포함)와 `sitemap.xml`을 추가했다. 마지막 수정일은 2026-12-02. 페이지를 더하거나 주소를 바꾸면 `sitemap.xml`도 고친다.
- 등록 절차(사용자): Google은 Search Console에서 `loopin.work`를 "도메인" 속성으로 등록(Cloudflare DNS에 TXT)하면 모든 하위 주소가 함께 등록된다. 네이버는 사이트마다 따로 등록하고, 받은 `naver-site-verification` 메타 태그를 이 사이트 `index.html`에 넣는다.
- 위치: 저장소 루트 `robots.txt`, `sitemap.xml`(GitHub Pages가 그대로 배포).
- 2026-12-03: 네이버 서치어드바이저 소유 확인 태그(`naver-site-verification`)를 `index.html` `<head>`에 넣음(`apps.loopin.work`용). 머지·배포 뒤 소유확인, 사이트맵 `https://apps.loopin.work/sitemap.xml` 제출.

## 2026-12-11 — 표준 주소(canonical) 태그 추가
- Search Console에서 `?open=<앱>`·`?lang=en` 주소 13개가 "사용자가 선택한 표준이 없는 중복 페이지"로 잡힘. 모두 같은 `index.html`이라 `<link rel="canonical" href="https://apps.loopin.work/">`를 넣어 대표 주소를 알려 줌. CSS·JS 변경 없음(버전 그대로).
