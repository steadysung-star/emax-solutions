# 이맥솔루션 사이트 — 인수인계

대상: Orca에서 돌리는 어떤 에이전트든 (Claude Code, Codex, Grok CLI, Cursor).
이 파일을 먼저 읽고 작업한다. 페이지를 긁어 내용을 다시 만들지 않는다.

기준일: 2026-11-13. 회사: 주식회사 이맥솔루션 (emaxsol.com). 분사 이후 공개 사업은 바이오디젤, 바이오중유, 베트남. 케미칼·MAXSAVER는 관계사 (주)이맥케미칼 쪽이다.

## 한 줄

공개 홈페이지는 구 사이트 디자인을 유지한 한/영 사이트다. 회사 사실의 원본은 `src/ssot/`다. 공고·공지만 관리자(`/login` → `/admin`)가 DB에 쓴다. 거래처·계약·매출·매입은 **빈 칸**이다. 확인 안 된 이름을 넣지 않는다.

## 스택

- TanStack Start + React + Vite. 라우트는 `src/routes/`. 영문은 `/en/...` 이고, `en.*.tsx`는 국문 페이지를 재사용한다.
- 스타일: `src/vendor/emax/*.css`가 구 사이트. `src/styles.css`가 그 위에 덮는 수정. Tailwind와 구 CSS가 겹친다. 클래스 하나 바꿀 때 화면을 본다.
- 글꼴 Pretendard. 색 `#ee7300` / `#c3d600`.
- DB: Postgres. `DATABASE_URL`이 있으면 Neon, 없으면 로컬 PGLite. 스키마는 `migrations/*.sql`만. 적용된 파일은 수정하지 말고 다음 번호를 추가한다.
- 로그인: 이메일+비밀번호가 켜져 있다. Google/X는 Grok 배포 환경용이다. 로컬·Orca에서는 이메일 계정이 본체다. `src/lib/auth/`는 `email-password.ts`의 플래그만 건드린다.

## 실행

```
npm install
npm run dev          # http://127.0.0.1:8080
npm test
npm run typecheck
node --experimental-strip-types scripts/export-ssot.mjs
```

`node_modules`는 포함하지 않았다. 받은 쪽에서 install 한다.

## 데이터 — 여기만 고친다

| 고칠 것 | 파일 | 비고 |
|---|---|---|
| 주소, 전화, 대표, 조직, 생산량, 실적, 관계사 | `src/ssot/catalog.ts` | id 변경 금지 |
| 연혁·특허 원문 | `src/data/history.ts`, `src/data/patents.ts` | `content.ts`가 id를 붙인다 |
| CEO·환경·윤리·안전 문장 | `src/ssot/copy.ts` | JSX에 문장 금지 |
| 공고·공지 (오픈 후) | `/admin` | 시드는 `src/data/posts.ts`. 라이브는 `cms_posts` |
| 메뉴 | `src/data/nav.ts` | |
| 화면 | `src/routes/*.tsx`, `src/styles.css` | |

조인 키: `partyId`, `siteId`, `productId`, `orgUnitId`. 나중 계약·전표·계정은 `contractId`, `tradeId`, `documentId`, `accountId`. 지금 이 네 테이블은 0건이다.

하지 말 것:

- 단석, 제이씨케미칼, 대경오앤티, HDO, SKIPC를 거래처로 추측해 넣기. 경쟁사일 수 있다.
- 이사회 이름, 인원 실명 공개.
- 인적분할을 광고 문구로 넣기.
- id 이름을 바꾸기. DuckDB·ERP는 이 id로 붙는다.
- 계약·매출 숫자를 공개 페이지에 그리기. `publication: public`만 그린다.

검증: `src/ssot/ssot.test.ts`. 덤프는 `public/ssot/emax-ssot-v1.2.0.json` 과 `/ssot` (noindex). 스키마는 `schema.ts`의 `1.2.0`. README의 1.1.0 문구는 오래됐다. 덤프를 믿는다.

## 화면에서 이미 반영된 것

- 한/영. 언어는 지구본 + 한국어/English. 상단 검은 관계사 바는 뺐다. 관계사는 푸터와 홈 하단.
- 조직: 관리본부(관리만), 영업부문, 순천(안전 없음), 정읍(환경기술 유지), 대전(에너지연구만), 해외(호치민). 이사회·이름 없음.
- 케미칼·첨가제·트레이딩·MAXSAVER 메뉴는 이맥케미칼로 넘긴다. MAXSAVER는 `https://www.maxsaver.co.kr/`.
- 공시 위젯은 가로 750px.
- 관리자: 첫 로그인 계정이 `/admin`에서 "관리자로 등록"을 눌러야 글을 쓸 수 있다. 이후 계정은 거절. 첨부 파일은 `/files/$id`.

## 아직 아닌 것

- 미리보기 DB는 프로세스가 죽으면 비워질 수 있다. 배포 DB가 진짜다.
- 윤리·인권 영문 일부는 아직 한국어 그대로다.
- 주소·실적 편집 화면은 없다. 마스터 파일을 고친다.
- 거래처 마스터, 계약, 매출·매입, 계정과목은 비어 있다. ERP가 우리 id를 FK로 받게 붙인다. 사이트 문장을 원본으로 쓰지 않는다.
- `src/styles.css`는 한 차례 복구된 상태다. 레이아웃을 크게 건드리기 전에 홈·CEO·조직·공시·영문을 브라우저로 본다.

## 다른 에이전트에게

1. 이 파일을 읽고 `src/ssot/README.md`와 `RULES`(dump.ts)를 따른다.
2. 사실 수정은 catalog / data / copy 만. 화면 수정은 routes + styles.
3. 공고 기능을 코드로 다시 심지 않는다. 이미 `src/cms/api.ts`가 있다.
4. 테스트가 빨간데 데이터를 추측해 맞추지 않는다. 빠진 값이면 비워 둔다.
