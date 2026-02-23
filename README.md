# FL 2026 AI Docent Service

React, TypeScript, Vite를 기반으로 한 AI 도슨트 서비스 프런트엔드 프로젝트 골격입니다. 라우팅과 UI 유틸, 기본 스타일 시스템을 선 구성해 이후 화면 개발과 데이터 연동을 빠르게 진행할 수 있도록 했습니다.

## 주요 구성 요소
- **페이지 라우팅**: `react-router` 기반으로 `Intro`, `DocentList`, `DocentDetail`, `QrScanner` 네 가지 화면을 라우터에 연결했습니다.
- **레이아웃 래퍼**: `src/components/Layouts/BaseLayout.tsx`에서 최대 너비 720px의 컨테이너를 제공합니다.
- **UI 컴포넌트 시드**: shadcn UI 프리셋을 활용한 `Button` 컴포넌트를 제공하며, `class-variance-authority`와 `tailwind-merge` 조합으로 변형을 관리합니다.
- **상태 · 네트워크 준비**: `@tanstack/react-query`와 `zustand`를 의존성에 포함해 데이터 패칭과 전역 상태 구성을 위한 토대를 마련했습니다.

## 기술 스택
- React 19, TypeScript 5.9, Vite 7
- React Router 7, TanStack Query 5, Zustand 5
- Tailwind CSS 4 + tw-animate, shadcn UI, Radix UI Slot
- ESLint 9, Stylelint 16

## 요구 사항
- Node.js 20 이상을 권장합니다.
- 패키지 매니저는 `pnpm`을 사용하며 루트의 `pnpm-lock.yaml`과 동기화해 주세요.

## 설치 및 실행
```bash
pnpm install
pnpm dev
```

### 주요 스크립트
- `pnpm dev`: Vite 개발 서버와 HMR을 실행합니다.
- `pnpm build`: `tsc -b` 이후 `vite build`로 프로덕션 번들을 생성합니다.
- `pnpm preview`: 사전 빌드된 결과물을 로컬에서 확인합니다.
- `pnpm lint`: ESLint 전체 검사를 수행합니다.
- `pnpm lint:style`: Stylelint 규칙을 점검합니다(자동 수정은 `lint:style:fix`).

## 디렉터리 구조
```
src/
├── index.tsx          # 앱 부트스트랩 및 RouterProvider 연결
├── index.css          # Tailwind 4, 폰트, 전역 테마 변수 정의
├── lib/
│   └── utils.ts       # tailwind-merge를 활용한 클래스 유틸리티
├── components/
│   ├── Layouts/
│   │   └── BaseLayout.tsx
│   └── ui/
│       └── button.tsx
├── pages/
│   ├── Intro/
│   │   └── Intro.tsx
│   ├── DocentList/
│   │   └── DocentList.tsx
│   ├── DocentDetail/
│   │   └── DocentDetail.tsx
│   └── QrScanner/
│       └── QrScanner.tsx
└── router/
    └── Router.tsx
```

tsconfig와 Vite 설정에서는 아래 경로 별칭을 제공합니다.
- `@/*` → `src/*`
- `@assets/*` → `src/assets/*`
- `@components/*` → `src/components/*`
- `@pages/*` → `src/pages/*`
- `@hooks/*` → `src/hooks/*`

## 스타일 가이드
- Tailwind CSS 4 인라인 테마(`@theme inline`)와 CSS 커스텀 프로퍼티를 활용해 밝은/어두운 모드를 정의했습니다.
- `src/index.css`에서 삼성 전용 서체를 `/public/fonts` 경로로 로딩하며, 공통 컨테이너와 폰트 유틸 클래스를 함께 선언했습니다.
- 추가 SCSS 유틸은 `src/assets/scss/` 하위 파셜로 정리할 수 있도록 폴더를 마련해 두었습니다.

## 개발 규칙
- TypeScript + ESLint 기본 규칙을 준수해 주세요. 불가피한 규칙 무시는 사유 주석과 함께 최소화해 주시기 바랍니다.
- 스타일 코드는 Stylelint로 관리하며 필요 시 `pnpm lint:style:fix`로 자동 정렬해 주세요.
- 테스트 프레임워크는 미구성 상태이므로 기능 추가 시 Vitest + React Testing Library 도입을 권장합니다(`src/__tests__/` 경로 사용).
