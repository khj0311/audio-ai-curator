# Repository Guidelines

## 프로젝트 구조 및 모듈 구성
- Vite 기반 React 19 + TypeScript SPA이며 진입점은 `src/index.tsx`에서 `RouterProvider`를 초기화합니다.
- 라우팅은 `src/router/Router.tsx`에 정의되어 있으며 `BaseLayout`을 루트로 `/`, `/list`, `/detail`, `/qr-scanner` 페이지를 매핑합니다.
- 화면 코드는 `src/pages`, 재사용 컴포넌트는 `src/components`(Layouts/ui/CookiePopup 등), 공통 유틸은 `src/lib`에 위치합니다. 상태 관리(`src/store`), 서비스/요청(`src/services`), 전역 타입(`src/types`) 구조를 유지해 주십시오.
- 정적 자산은 `public/`, 모의 데이터·카피는 `src/dummy`, `src/copydeck`, 네트워크 목킹은 `src/mocks`에 둡니다. 절대 경로 별칭 `@/*`, `@assets/*`, `@components/*`, `@pages/*`, `@hooks/*`를 적극 사용합니다.

## 빌드·테스트·개발 명령
- 의존성 설치: `pnpm install`
- 개발 서버: `pnpm dev` (Vite HMR, `.env` 변경 시 재시작)
- 프로덕션 빌드: `pnpm build` (`tsc -b` 후 `vite build --mode prod`)
- 로컬 프리뷰: `pnpm preview`
- 린트: `pnpm lint` (ESLint), `pnpm lint:style` / `pnpm lint:style:fix` (Stylelint, 자동 수정)

## 코딩 스타일 및 네이밍
- TypeScript + ES Module, 2칸 공백 들여쓰기, 사이드이펙트 최소화를 기본으로 합니다.
- 컴포넌트는 PascalCase, 훅·상수·헬퍼는 camelCase, Tailwind 커스텀 프로퍼티는 케밥 케이스를 사용합니다.
- Tailwind CSS 4를 사용하며 전역 토큰과 폰트는 `src/index.css`에서 관리합니다. Shadcn 스타일 UI는 `src/components/ui`를 확장해 일관성을 유지해 주십시오.
- ESLint/Stylelint 규칙 준수를 기본으로 하며, 규칙 무시는 주석 사유를 명시한 최소 범위로만 허용합니다.

## 테스트 지침
- 기본 테스트 프레임워크는 아직 없으며, 도입 시 Vitest + React Testing Library를 권장합니다.
- 테스트 파일은 `src/__tests__/ComponentName.test.tsx` 형태로 두고, 핵심 사용자 흐름은 `pnpm preview`에서 수동 검증하십시오.
- 새 기능 추가 시 주요 분기·상호작용에 대한 단위 테스트와 목킹 데이터를 `src/mocks`와 함께 정리해 주시면 좋습니다.

## 커밋 및 PR 가이드라인
- 커밋 메시지는 명령형 현재 시제로 간결하게 작성합니다. 예: `Add docent schedule card`.
- 변경 범위를 작게 유지하고, 관련 이슈를 커밋 본문 또는 PR 설명에 링크합니다.
- 머지 전 `pnpm lint`, `pnpm lint:style`을 실행해 CI 결과를 사전 확인합니다.
- PR에는 변경 배경, 주요 구현 사항, 수동 테스트 결과, UI 변경 시 스크린샷을 포함해 주세요.

## 보안·환경 설정
- `.env` 파일로 환경 변수를 관리하고, 값 변경 시 개발 서버를 재시작해 반영하십시오.
- 정적 자산·폰트는 `public/`에 두면 Vite가 그대로 서빙합니다. 외부 네트워크 호출은 서비스 레이어로 한정해 추적 가능하도록 유지합니다.

## 에이전트 커뮤니케이션
- 이 저장소와 연동된 AI 에이전트는 모든 응답을 한국어 존댓말로 제공합니다.
- 사용자 지시를 우선하되, 리스크나 불확실성이 있으면 근거와 함께 즉시 공유해 주세요.
