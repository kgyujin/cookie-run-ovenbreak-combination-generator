<div align="center">

<img src="app/icon.png" alt="" width="88" />

# 쿠오븐 조합표 생성기

**쿠키런: 오븐브레이크 12개 아레나 조합표를 만들고, 이미지로 저장하거나 짧은 링크로 공유하세요.**

<sub>CROB Combo Generator: an unofficial, fan-made arena combo sheet tool for Cookie Run: OvenBreak.<br/>비공식 팬 프로젝트입니다. 이 콘텐츠는 데브시스터즈의 제휴, 후원 또는 승인을 받지 않은 콘텐츠입니다.</sub>

[사이트 열기](https://crob-generator.vercel.app) &nbsp;|&nbsp; [저작권과 이용 범위](#저작권과-이용-범위) &nbsp;|&nbsp; [아이템 추가하기](#아이템-추가하기) &nbsp;|&nbsp; [데이터 관리 페이지](#데이터-관리-페이지) &nbsp;|&nbsp; [개발](#개발)

![Next.js](https://img.shields.io/badge/Next.js-14-000?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=fff)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?logo=tailwindcss&logoColor=fff)
![Supabase](https://img.shields.io/badge/Supabase-짧은_링크-3ecf8e?logo=supabase&logoColor=fff)

<img src="docs/preview.webp" alt="조합표 편집 화면" width="900" />

</div>

## 주요 기능

- **조합표 편집**: 시즌명, 시즌 요리와 재료, 아레나마다 메인과 대체 조합(펫, 쿠키, 보물, 마법사탕, 축복, 요리, 최고점, 유튜브 링크)
- **이미지 저장**: 어떤 기기에서 저장해도 같은 크기와 비율(2열)의 이미지
- **짧은 링크 공유**: 보기 전용(`https://…/v/a1B2c3D4e5`, 빈 칸은 감추고 번호를 누르면 영상)과 편집 가능(`…/s/a1B2c3D4e5`) 중에서 골라 공유. 예전 긴 링크(`?data=`)도 계속 열림
- **보관함과 테마**: 조합표를 이름 붙여 여러 개 보관하고 다시 불러오기, 꾸미기를 테마로 저장해 다른 조합표에 적용
- **꾸미기 설정**: 배경(단색, 그라데이션, 이미지), 글꼴, 글자 정렬과 위치, 점수 표기(콤마, 억 만, K M), 카드와 여백, 칸 위치(꾹 눌러 옮기기), 보이는 영역. 조합표를 보면서 바로 조정
- **아레나 메모와 영상**: 아레나마다 메모와 유튜브 영상 여러 개
- **실행 취소**: 방금 한 것부터 차례로 되돌리기 (Ctrl+Z)
- **어디서나 같은 배치**: PC, 태블릿, 휴대폰 가로와 세로 모두 같은 비율로 확대, 축소
- **업데이트 소식**: 새 아이템이 올라가면 자동으로 소식이 만들어지고, 다시 방문한 사용자에게 한 번 보여줌
- **접근성**: 모든 칸을 키보드로 조작, 스크린리더 지원, 명도 대비 WCAG AA

## 저작권과 이용 범위

> 이 콘텐츠는 데브시스터즈의 제휴, 후원 또는 승인을 받지 않은 콘텐츠입니다.<br/>
> This content is not affiliated, sponsored or approved by Devsisters.

쿠오븐 조합표 생성기는 쿠키런: 오븐브레이크 팬이 비상업 목적으로 만든 비공식 도구입니다. 쿠키, 펫, 보물 같은 게임 이미지와 "쿠키런" 명칭의 권리는 데브시스터즈에 있습니다. 문제가 되는 자료가 있으면 [이슈](https://github.com/kgyujin/cookie-run-ovenbreak-combination-generator/issues)로 알려 주세요. 바로 내리겠습니다.

### 따르는 규정

데브시스터즈 [유저 콘텐츠 규정](https://policy.devsisters.com/ko/content-policy/)([영문](https://policy.devsisters.com/en/content-policy/))은 게임, 아트워크, 캐릭터, 로고 같은 데브시스터즈 IP를 팬아트, 위키, 디지털 이미지 같은 유저 콘텐츠에 쓸 수 있게 하고, 아래 조건을 붙입니다. 이 프로젝트는 조건마다 다음처럼 지킵니다. (규정 확인일: 2026-12-07)

| 규정 조건 | 이 프로젝트에서 지키는 방법 |
|---|---|
| 상업적 사용 금지 (판매, 과금 금지) | 광고, 유료 기능, 후원 링크를 두지 않습니다. 방문 통계(Vercel Analytics)는 이용 현황 확인용이며 수익과 관계없습니다. |
| 정해진 면책 문구 표기 | 위 문구를 사이트 하단(`components/SiteFooter.tsx`)과 이 README에 규정 원문 그대로 둡니다. 문구를 고쳐 쓰지 마세요. |
| 모욕적, 불법적, 불쾌한 사용 금지 | 게임 이미지는 아이템 아이콘으로만 쓰고, 원래 모습을 해치는 방식으로 바꾸지 않습니다. |
| 데브시스터즈의 게시 거부, 삭제 권한 | 요청을 받으면 해당 자료나 사이트를 바로 내립니다. |
| 제3자 권리 침해 금지 | 글꼴, AI 모델 같은 다른 자료는 각 라이선스를 따릅니다([그 밖의 자료](#그-밖의-자료)). |

규정은 바뀔 수 있습니다. 기능을 크게 바꾸거나 다른 곳에 소개하기 전에 원문을 다시 확인하세요.

### 이름

- 한글 이름은 **쿠오븐 조합표 생성기**, 영문 이름은 **CROB Combo Generator**입니다. 한국어 화면과 문서에는 한글 이름을, 영어로 소개할 때는 영문 이름을 씁니다.
- 화면 상단처럼 자리가 좁은 곳에서는 "쿠오븐 조합표"로 줄여 씁니다.
- "쿠키런"은 서비스 이름으로 쓰지 않고, 어떤 게임용 도구인지 설명할 때만 씁니다.
- 데브시스터즈 로고와 게임 로고는 쓰지 않습니다. 사이트 아이콘은 직접 그린 쿠키 그림입니다.

### 게임 이미지를 올릴 때

- 게임에 출시되어 누구나 볼 수 있는 아이템 이미지만 올립니다. 출시 전 아이템처럼 공개되지 않은 자료는 올리지 않습니다.
- 데브시스터즈가 내려 달라고 한 이미지는 다시 올리지 않습니다.

### 그 밖의 자료

| 자료 | 조건 |
|---|---|
| Pretendard 글꼴 | SIL Open Font License 1.1 |
| 쿠키런 글꼴 (꾸미기 설정의 "쿠키런" 글꼴) | 아래 [쿠키런 글꼴](#쿠키런-글꼴) 참고 |
| waifu2x, Real-ESRGAN, isnet-anime 모델 | 각각 MIT, BSD-3-Clause, Apache-2.0. 원문은 `public/models/LICENSE-*.txt` |

#### 쿠키런 글꼴

[쿠키런 글꼴 라이선스](https://www.cookierunfont.com)(LICENSE 문서, 2024년 5월 개정판, 2026-12-07 확인)의 조건과 이 프로젝트의 사용 방식입니다.

| 라이선스 조건 | 이 프로젝트 |
|---|---|
| 모든 사용자가 무료로, 상업적 목적까지 쓸 수 있습니다. 글꼴 자체를 판매하거나 수정해 재배포하는 것은 금지합니다. | 글꼴 파일을 저장소에 넣지 않고, 배포된 파일을 수정 없이 웹 글꼴로 불러옵니다(`app/globals.css`). |
| 웹 페이지 등에 넣어 쓸 때는 라이선스 전문을 포함하거나 출처를 표기합니다. | 사이트 하단 고지에 "데브시스터즈에서 제작한 ‘쿠키런 글꼴’"을 표기합니다. |
| 쿠키런 딩벳 10자(U+E000~U+E009)는 비상업 용도로만 쓸 수 있습니다. | 비상업 도구이므로 조건 안에 있습니다. |
| 2020-11-01부터 게임산업군의 사용은 상업적, 비상업적 모두 금지합니다. 게임 관련 마케팅 저작물과 판매, 증정용 상품 제작도 포함합니다. | 이 프로젝트는 게임 회사의 서비스나 상품이 아닌 개인의 비상업 팬 도구라서 금지 대상인 게임산업군 사용으로 보지 않았습니다. 이 판단은 문서에 명시된 내용이 아닙니다. 데브시스터즈가 해당한다고 알려 오면 글꼴 선택지를 바로 뺍니다. |

## 아이템 추가하기

새 쿠키, 펫, 보물 등은 **이미지 파일만 올리면** 사이트에 나타납니다. 방법은 두 가지입니다.

| 방법 | 이런 분께 | 반영 |
|---|---|---|
| [데이터 관리 페이지](#데이터-관리-페이지) | Git이 익숙하지 않은 관리자 | 저장 후 1~3분 |
| [저장소에 직접 올리기](#저장소에-직접-올리기) | Git으로 작업하는 개발자 | main에 올린 후 1~3분 |

> [!NOTE]
> 아이템 목록(`public/data/gameData.json`)과 작은 미리보기 이미지는 빌드할 때 자동으로 만들어집니다. 직접 고치거나 커밋하지 않습니다.

### 데이터 관리 페이지

관리자에게만 알려 준 주소에서 GitHub로 로그인하면, 화면에서 바로 데이터를 관리할 수 있습니다.

- 아이템 추가 (여러 장 한 번에, 끌어다 놓기나 붙여넣기도 가능, 이미지마다 종류와 등급 지정, 파일 이름이 아이템 이름)
- 이름 바꾸기, 등급 옮기기, 이미지 바꾸기, 삭제
- 숨기기, 맨 앞에 고정, 검색용 다른 이름, 설명 (칸 위 버튼으로 바로 켜고 끄기)
- 여러 개를 골라 한꺼번에 숨기기, 고정, 등급 옮기기, 삭제 (Shift로 범위 선택)
- 수정 창에서 이전, 다음 아이템으로 넘기며 고치기 (Alt + ←/→), 새 이미지를 끌어다 놓아 바꾸기
- 이미지 다듬기: AI로 키우기(waifu2x 노이즈 제거 단계, Real-ESRGAN), 배경 투명하게(색으로 또는 AI 캐릭터 인식), 지우기와 살리기 붓, 테두리와 여백, 원본과 크게 겹쳐 비교. 여러 장에 같은 설정 적용 (모델은 브라우저의 그래픽 카드로 계산)
- 업데이트 소식 쓰기, 고치기, 지우기
- 모든 종류에서 한 번에 검색, 숨김이나 맨 앞, 저장 전 변경만 모아 보기
- Ctrl+S로 저장 확인 창 열기

바꾼 내용은 아이템 칸에 "변경 예정", "삭제 예정"으로 표시되고, 저장 전에 하나씩 되돌릴 수 있습니다. **저장** 한 번으로 main에 커밋 1개로 올라가고, 1~3분 뒤 사이트에 반영됩니다. 커밋 작성자는 로그인한 관리자 본인입니다. 저장 중에 로그인이 끝나도 바꾼 내용은 그대로 남아 있어서, 다시 로그인한 뒤 이어서 저장할 수 있습니다.

> [!IMPORTANT]
> 저장소에 **Write 이상 권한**이 있는 GitHub 계정만 들어올 수 있습니다. 함께 관리할 사람은 저장소 Settings → Collaborators에서 초대해 주세요. 권한을 빼면 다음 요청부터 바로 막힙니다.

<details>
<summary><b>처음 한 번 설정하기 (저장소 관리자)</b></summary>

1. **GitHub OAuth 앱 만들기**: GitHub → Settings → Developer settings → OAuth Apps → New OAuth App
   - Homepage URL: `https://crob-generator.vercel.app`
   - Authorization callback URL: `https://crob-generator.vercel.app/api/studio/callback`
   - 만든 뒤 **Generate a new client secret**
2. **Vercel 환경변수 추가**: Vercel 프로젝트 → Settings → Environment Variables (Production)

   | 이름 | 값 |
   |---|---|
   | `STUDIO_PATH` | 관리 페이지 주소. 영문, 숫자, `-`, `_` 8자 이상으로 추측하기 어렵게 (예: `k7q-room-2x91`) |
   | `GITHUB_CLIENT_ID` | OAuth 앱의 Client ID |
   | `GITHUB_CLIENT_SECRET` | OAuth 앱의 Client secret |
   | `STUDIO_SESSION_SECRET` | 32자 이상 무작위 문자열 (`openssl rand -base64 32`) |

3. **다시 배포**하면 `https://crob-generator.vercel.app/<STUDIO_PATH>` 에서 열립니다.

> [!WARNING]
> 위 값들은 비밀입니다. 저장소의 `.env`에 적지 말고 Vercel 환경변수(로컬에서는 `.env.local`)에만 넣어 주세요. 관리 페이지 주소도 저장소나 공개된 곳에 적지 않습니다.

</details>

<details>
<summary><b>보안 방식</b></summary>

- 환경변수로 정한 주소에서만 열립니다. 주소는 저장소에도, 사이트의 공개 파일에도 남지 않고 검색엔진 수집도 막혀 있습니다.
- 로그인 정보는 서버에서만 읽을 수 있는 암호화 쿠키(8시간)에 담기고, 요청마다 저장소 쓰기 권한을 다시 확인합니다.
- 다른 사이트에서 보낸 저장 요청은 거절하고, 로그아웃하면 GitHub 토큰도 폐기합니다.
- 올린 이미지는 파일 내용으로 형식(PNG, JPG, WEBP)을 확인하고, 크기와 이름, 저장 경로를 서버에서 다시 검사합니다.
- GitHub 권한은 공개 저장소에 커밋하는 데 필요한 `public_repo`만 요청합니다.

</details>

#### 내 컴퓨터에서 쓰기 (로컬 모드)

GitHub 로그인 없이, 저장하면 **프로젝트 폴더의 파일이 바로 바뀌는** 방식입니다. 바뀐 파일을 확인한 뒤 직접 커밋하고 푸시하면 사이트에 반영됩니다.

1. 프로젝트 폴더의 `.env.local`에 `STUDIO_LOCAL=1`을 적습니다.
2. `npm run dev`로 띄운 뒤 `http://localhost:3000/studio-local`을 엽니다.
3. 저장하면 `public/images/`, `data/item-meta.json`, `data/updates.json`이 바뀌고, 아이템 목록과 작은 이미지도 바로 다시 만들어져 `http://localhost:3000`에서 확인할 수 있습니다.

> [!NOTE]
> 로컬 모드는 `npm run dev`(개발 서버)에서만 켜지고, 이 컴퓨터에서 연 요청(`localhost`)만 받습니다. 배포된 사이트에서는 `STUDIO_LOCAL`이 있어도 꺼져 있습니다.

### 저장소에 직접 올리기

이미지를 아래 폴더에 넣고 main에 올립니다.

| 종류 | 폴더 | 등급 폴더 |
|---|---|---|
| 쿠키 | `public/images/cookies/` | 필요 |
| 펫 | `public/images/pets/` | 필요 |
| 보물 | `public/images/treasures/` | 필요 |
| 마법사탕 | `public/images/magic_candies/` | 필요 |
| 요리 | `public/images/dishes/` | 없음 |
| 재료 | `public/images/ingredients/` | 없음 |
| 축복 | `public/images/blessings/` | 없음 |

- 등급 폴더: `legendary`, `epic`, `rare`, `common`
- **파일 이름이 곧 사이트에 보이는 이름**입니다. 예: `public/images/cookies/epic/파김치.png` → "파김치"
- 형식은 PNG(권장), JPG, WEBP. 1MB 이하를 권장합니다.
- 새 쿠키는 보통 쿠키, 마법사탕, 펫 세 폴더에 **같은 이름**으로 넣습니다.

<details>
<summary><b>추가 정보: <code>data/item-meta.json</code></b></summary>

이름으로 지정하며, 같은 이름이면 쿠키, 마법사탕, 펫 모두에 적용됩니다.

```jsonc
{
  "pinned": ["빈배경", "공사중"],            // 선택 창 맨 앞에 고정
  "added": {},                                // (보통 비워 둠) 추가 날짜를 Git 기록 대신 직접 정할 때만
  "aliases": { "브레이브 로드": ["브로"] },   // 검색용 다른 이름
  "descriptions": { "lv1": "설명 문구" },     // 선택 창에 보이는 설명
  "hidden": [],                               // 파일은 두고 목록에서만 숨기기
  "renamed": { "옛 이름": "새 이름" }          // 파일 이름을 바꿨을 때
}
```

실제 파일은 주석을 쓸 수 없는 JSON입니다.

</details>

> [!TIP]
> 파일 이름을 바꿀 때(오타 수정 등)는 `renamed`에 `"옛 이름": "새 이름"`을 추가하면 예전에 저장하거나 공유한 조합표도 새 이미지로 이어집니다. 등급 폴더만 옮긴 경우는 자동으로 이어집니다. 데이터 관리 페이지에서 이름을 바꾸면 이 작업도 자동으로 됩니다.

#### 업데이트 소식

새 이미지가 올라가면 빌드할 때 Git 기록에서 처음 추가된 날짜를 읽어 "쿠키 추가: ○○" 같은 소식을 **자동으로** 만듭니다. 새 아이템에는 30일 동안 NEW 배지가 붙습니다.

- 같은 이름의 쿠키, 펫, 마법사탕은 쿠키 한 줄로 묶입니다.
- 한 날짜에 40개보다 많이 추가된 일괄 작업은 소식에서 뺍니다.
- 기능 변경 같은 다른 소식은 `data/updates.json`에 씁니다. `·`, `ㅡ` 같은 기호 대신 쉼표나 문장으로 써 주세요.

```json
[{ "date": "2026-11-10", "title": "기능 개선", "items": ["설정에 카드 꾸미기 추가"] }]
```

> [!NOTE]
> Vercel은 기본적으로 최근 커밋 일부만 받아서 빌드합니다. 오래된 소식까지 모두 보이게 하려면 Vercel 환경변수에 `VERCEL_DEEP_CLONE=true`를 추가하세요.

#### 검사

```bash
npm run check:content
```

- **오류**: 고쳐야 배포됩니다. 예) 등급 폴더 이름 오타, 지원하지 않는 형식, `renamed`의 새 이름 파일이 없음, JSON 문법 오류
- **경고**: 사이트는 동작합니다. 예) 쿠키와 같은 이름의 펫이나 마법사탕이 없음, `item-meta.json`에 적은 이름의 파일이 없음

PR이나 main 이외의 브랜치에 올리면 **검사** 워크플로가 자동으로 실행됩니다. main 배포 때도 빌드 과정에서 검사하며, 오류가 있으면 배포되지 않고 이전 버전이 유지됩니다.

## 배포 흐름

```mermaid
flowchart LR
  A[관리 페이지 저장<br/>또는 main에 push] --> B{커밋한 사람}
  B -- 저장소 주인 --> D[Vercel 배포]
  B -- 협업자 --> C[Trigger Vercel Deploy<br/>워크플로가 빈 커밋] --> D
```

Vercel 무료(Hobby) 플랜은 저장소 주인의 커밋만 배포하므로, 협업자가 올린 변경은 `.github/workflows/auto-deploy.yml`이 주인 이름으로 빈 커밋을 남겨 배포를 이어 줍니다.

## 개발

Node.js 20 이상이 필요합니다.

```bash
npm install
npm run dev            # http://localhost:3000
npm run build          # 프로덕션 빌드 (아이템 데이터 생성 포함)
npm run lint
npm run check:content  # 아이템 이미지와 메타데이터 검사
npm run design:lint    # DESIGN.md 형식과 명도 대비 검사
```

### 짧은 공유 링크 (Supabase)

1. Supabase 프로젝트에 `supabase/migrations/`의 SQL을 적용합니다.
2. `.env.example`을 참고해 `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`를 설정합니다.

> [!NOTE]
> 저장소의 `.env`에 들어 있는 값은 브라우저에 공개되는 용도의 키입니다. 데이터는 RLS로 막혀 있고 `create_share`, `get_share` 두 함수로만 접근할 수 있으며, IP별 요청 수 제한이 걸려 있습니다. 설정이 없거나 연결에 실패하면 긴 링크로 대신 공유합니다.

### 디자인 기준

편집 화면의 색, 글꼴, 간격, 모서리, 컴포넌트 규칙은 [`DESIGN.md`](DESIGN.md)([google-labs-code/design.md](https://github.com/google-labs-code/design.md) 형식)가 원본입니다. 색을 바꿀 때는 DESIGN.md를 고친 뒤 `npm run design:tokens`를 실행하면 Tailwind 클래스(`bg-primary`, `text-ink` 등)에 반영됩니다.

조합표는 기준 크기(2열 1552px, 1열 764px)로 디자인돼 있고, 모든 크기를 `u(px)`로 지정해 화면 폭에 맞춰 통째로 확대, 축소합니다. 화면 폭이 1000px 이상이면 2열, 좁으면 1열로 보여줍니다.

### 프로젝트 구조

```
app/
  page.tsx                 편집 화면 (/s/:id 편집 가능 링크도 같은 화면)
  v/page.tsx               보기 전용 링크 화면 (/v/:id)
  [slug]/page.tsx          데이터 관리 페이지 (STUDIO_PATH 주소, 로컬 모드면 /studio-local. 그 밖의 주소는 404)
  api/studio/              로그인, 데이터 조회, 저장(커밋, 로컬 모드면 프로젝트 폴더에 쓰기)
components/
  Editor.tsx               화면 전체 (데이터와 공유 링크 불러오기)
  Toolbar.tsx              도구 막대 (업데이트, 실행 취소, 보관함, 설정, 이미지 저장, 링크 공유)
  Viewer.tsx               보기 전용 화면
  SiteFooter.tsx           비공식 팬 콘텐츠 고지 (화면 맨 아래, 이미지 저장에는 들어가지 않음)
  LibraryDialog.tsx, SavedList.tsx   조합표 보관함, 테마 목록
  Header.tsx, ComboBlock.tsx, Slot.tsx   조합표
  ImageSelectModal.tsx     아이템 선택 창
  SettingsPanel.tsx        꾸미기 설정
  studio/                  데이터 관리 화면, 저장 전 변경 목록
  ui/                      버튼, 창, 아이콘
lib/
  board.ts                 배율 단위 u(), 배경과 카드 스타일
  items.ts                 아이템 조회, 예전 경로를 현재 아이템으로 연결
  share.ts                 짧은 링크
  library.ts               보관함, 테마 (브라우저에 저장)
  exportImage.ts           이미지 저장 (html2canvas, 필요할 때만 불러옴)
  studio/                  데이터 관리 서버 로직 (GitHub 커밋, 로컬 모드, 검사), 이미지 다듬기 계산과 AI 모델 실행
store/useAppStore.ts       편집 상태 (브라우저에 자동 저장)
scripts/generateImageData.js   이미지 폴더 → 아이템 목록, 검사, 업데이트 소식
data/                      item-meta.json, updates.json
supabase/migrations/       짧은 링크 DB 구조
```
