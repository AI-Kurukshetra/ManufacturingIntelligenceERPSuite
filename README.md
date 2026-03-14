# ManuCore ERP

Modern cloud-native manufacturing ERP SaaS built with Next.js 14, TypeScript, Tailwind CSS, shadcn/ui, Supabase-ready data helpers, and Recharts analytics.

## Stack

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Supabase (`@supabase/ssr` + `@supabase/supabase-js`)
- Recharts
- Vercel-ready deployment

## App Areas

- Marketing website at `/`
- ERP dashboard and modules at `/dashboard`, `/inventory`, `/production`, `/orders`, `/suppliers`, `/customers`, `/quality`, `/analytics`, `/settings`

## Project Structure

```text
app/
  api/
  (erp)/
  layout.tsx
  page.tsx
components/
  charts/
  erp/
  marketing/
  providers/
  ui/
lib/
  demo-data.ts
  forecasting.ts
  supabase/
  types.ts
scripts/
  seed-demo.ts
supabase/
  schema.sql
  seed.sql
```

## Local Development

```bash
npm install
npm run dev
```

Create `.env.local` from `.env.example` and provide:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## Supabase

1. Create a Supabase project.
2. Run the SQL in `supabase/schema.sql`.
3. Generate demo seed SQL with:

```bash
npm run seed:demo
```

4. Run the generated `supabase/seed.sql` in the Supabase SQL editor.

## Deployment to Vercel

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in the Vercel project settings.
4. Deploy with the default Next.js settings.

## Notes

- `toast` in newer shadcn registries is handled through `sonner`, so the app uses the current shadcn notification pattern.
- API routes currently return typed demo data and are ready to be connected to live Supabase queries.
