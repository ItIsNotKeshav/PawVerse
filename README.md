# PawVerse

PawVerse is an animal welfare web app built with Next.js and Supabase. It has a landing page, sign-up and login, and a dashboard. In the dashboard, people can list pets for adoption, browse listed pets and apply to adopt one, and review adoption applications. It also has sections for community feeding drives, vets, animal welfare law and welfare campaigns. Several of those sections use sample data that ships with the code.

The project started on v0.dev, which also set up its Vercel deployment.

## Features

- **Landing page**: introduces the platform and its modules
- **Sign-up and login**: users are stored in a Supabase `users` table, and passwords are hashed with bcryptjs in the browser
- **PawMatch**: lists pets from the Supabase `pets` table and links to an adoption interest form
- **Add a pet**: a form that saves a new pet to `pets`. It can also ask a separate prediction service (`http://localhost:8000/predict_adoption`) how likely the pet is to be adopted
- **Adoption applications**: interest forms are saved to `adoption_list`. The approvals page lists them, and each one can be approved or rejected
- **Foster interest form**
- **FeedMap, VetNet, LawPaw and PawPortal**: feeding drives, vet directory, animal law guides and welfare campaigns, all from the sample data in `data/`
- **Chat button**: sends questions to a local assistant service at `http://localhost:8000/ask-short`, `/ask-medium` or `/ask-long`

The prediction and chat features need a separate backend on port 8000. That backend is not part of this repo.

## Tech stack

- Next.js 15 (App Router), React 19, TypeScript
- Supabase (`@supabase/supabase-js`)
- Tailwind CSS 3, shadcn/ui on Radix UI, Framer Motion, Lenis smooth scrolling
- Zustand for the signed-in user, React Hook Form + Zod for forms
- axios, bcryptjs, Recharts

## Project structure

```
app/
  page.tsx                 Landing page
  auth/                    Login and sign-up
  dashboard/               Dashboard, approvals, adoption and foster interest forms
components/
  dashboard/               PawMatch, FeedMap, VetNet, LawPaw, PawPortal, add-pet form
  auth/                    Login and sign-up forms
  ui/                      shadcn/ui components
data/                      Sample data for FeedMap, VetNet, LawPaw and PawPortal
lib/supabseclient.ts       Supabase client
store/userStore.tsx        Zustand user store
schemas/, types/           Zod schemas and TypeScript types
```

## Getting started

You need Node.js 22 or newer: the Supabase client in `package-lock.json` (2.120.1, updated for a security fix in `@supabase/auth-js`) requires it. The repo has both `package-lock.json` and `pnpm-lock.yaml`. These steps use npm.

```bash
npm install --legacy-peer-deps   # @studio-freight/react-lenis declares an older React peer range
npm run dev                      # http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`.

## Environment variables

Create `.env.local` with:

| Name | Used for |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_API_KEY` | Supabase anon key |

The app expects these Supabase tables: `users`, `pets` and `adoption_list`.
