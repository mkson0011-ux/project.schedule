# project.schedule

프로젝트 일정관리 페이지 (Google Calendar 기반 폼)

## Tech Stack

- [Next.js](https://nextjs.org) (App Router, TypeScript, Turbopack)
- [Tailwind CSS](https://tailwindcss.com)
- [Drizzle ORM](https://orm.drizzle.team) + [drizzle-kit](https://orm.drizzle.team/kit-docs/overview)
- [Supabase](https://supabase.com) (Postgres + Auth)
- Google Calendar API (연동 예정)

## Getting Started

1. 환경 변수 설정

   `.env.example`을 복사해서 `.env.local`을 만들고 값을 채워주세요.

   ```bash
   cp .env.example .env.local
   ```

2. 의존성 설치

   ```bash
   npm install
   ```

3. 개발 서버 실행

   ```bash
   npm run dev
   ```

   [http://localhost:3000](http://localhost:3000)에서 확인할 수 있습니다.

## Database (Drizzle + Supabase)

- 테이블 스키마: `src/db/schema.ts`
- DB 클라이언트: `src/db/index.ts`
- 설정: `drizzle.config.ts`

```bash
npm run db:generate   # 스키마 변경사항으로 마이그레이션 파일 생성
npm run db:migrate    # 마이그레이션 적용
npm run db:push       # 스키마를 DB에 바로 반영 (개발용)
npm run db:studio     # Drizzle Studio 실행
```

## Supabase Client

- 브라우저(Client Component): `src/lib/supabase/client.ts`
- 서버(Server Component/Action): `src/lib/supabase/server.ts`
