# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

쇼핑 리스트 웹 앱 — React 19 + TypeScript + Vite로 구성된 SPA. 아이템 추가/삭제/체크 기능을 제공하며, Supabase를 백엔드 데이터베이스로 사용한다.

## Commands

- `npm run dev` — 개발 서버 실행 (http://localhost:5173)
- `npm run build` — TypeScript 타입 체크 + 프로덕션 빌드 (`tsc -b && vite build`)
- `npm run lint` — ESLint 실행
- `npm run preview` — 빌드된 결과물 로컬 프리뷰

## Architecture

- **Vite + React + TypeScript** SPA (ESM, `"type": "module"`)
- 단일 컴포넌트 구조: `src/App.tsx`에 모든 상태와 UI가 포함됨
- **Supabase** 연동: `src/supabaseClient.ts`에서 클라이언트 생성, `shopping_items` 테이블 사용
  - 테이블 스키마: `id` (bigint, auto), `name` (text), `checked` (boolean), `created_at` (timestamptz)
  - RLS 활성화, 익명 접근 허용 정책 적용
- 환경 변수: `.env` 파일에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` 설정 필요 (`.env.example` 참고)
- 스타일: CSS 변수 기반, 다크모드 자동 지원 (`prefers-color-scheme`)
  - `src/index.css` — 전역 변수 및 리셋
  - `src/App.css` — 컴포넌트 스타일
- TypeScript 설정이 `tsconfig.app.json` (앱)과 `tsconfig.node.json` (Vite/빌드)으로 분리됨

## Key Conventions

- 한국어 UI (placeholder, 버튼 텍스트 등)
- ESLint 설정: `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` 사용
