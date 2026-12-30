# Daily Money Tracker

A personal budgeting app built around one question: **how much can I still spend today?**

You enter the money you have until your next salary. The app splits it evenly across the days, and every expense or income you add updates what is left for the day and what you have saved so far. It works on phones and desktops and can be installed as an app. The interface is in Azerbaijani.

![Desktop dashboard with calendar, day view and period table](docs/screenshots/desktop.png)

| Day | Calendar | Table |
|---|---|---|
| ![Day view on a phone](docs/screenshots/phone-day.png) | ![Calendar view on a phone](docs/screenshots/phone-calendar.png) | ![Table view on a phone](docs/screenshots/phone-table.png) |

## Features

- **Daily limit** calculated from a budget and a date range, for example from one salary to the next
- **Running balance** that carries unspent money and overspending through the whole period
- **Calendar** with each day's balance; days over the limit are red
- **Period table** with totals and progress
- **Editing past days**: open any day and add or remove entries
- **Sync across devices** through Supabase, with separate data for each user
- **Passkey sign-in** with Face ID, Touch ID or Windows Hello
- **Light and dark themes** that follow the device setting

## How it works

| Value | Formula |
|---|---|
| Daily limit | budget ÷ days in the period |
| Day's balance | daily limit − expenses + income |
| Total balance | sum of the daily balances from the start of the period |

For example, 600 ₼ over 30 days gives a limit of 20 ₼ a day:

| Day | Expenses | Income | Day's balance | Total balance |
|---|---|---|---|---|
| 1 | 5.00 | 0.50 | 15.50 | 15.50 |
| 2 | 3.00 | 0.00 | 17.00 | 32.50 |
| 3 | 26.00 | 0.00 | −6.00 | 26.50 |

The limit stays the same for the whole period, and a day without entries counts as nothing spent. Amounts are stored as whole qəpik (1 ₼ = 100 qəpik) to avoid rounding errors. If a budget does not divide evenly, some days get one extra qəpik, so the limits always add up to the exact budget.

## Tech stack

- [React](https://react.dev) and [TypeScript](https://www.typescriptlang.org), built with [Vite](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com)
- [Supabase](https://supabase.com) for the database and authentication
- [Vitest](https://vitest.dev) and [Oxlint](https://oxc.rs)
- [Vercel](https://vercel.com) for hosting

## Getting started

You need Node.js 20.19 or later in the 20.x line, or 22.12 or later.

```bash
git clone https://github.com/humbatovqara/daily-money-tracker.git
cd daily-money-tracker
npm install
npm run dev
```

Without any configuration the app runs in **trial mode**: there is no sign-in, and data stays in the current browser. Trial data is not moved to Supabase later.

### Connecting Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run [`supabase/schema.sql`](supabase/schema.sql). It creates the tables and the row level security policies.
3. Turn off new user sign-ups in the **Authentication** settings. The app has no registration screen; accounts are created by hand.
4. Go to **Authentication → Users → Add user → Create new user** and create an account with **Auto Confirm User** selected. Repeat this for every new user.
5. Copy `.env.example` to `.env.local`, fill in both values and restart the dev server.

| Variable | Value |
|---|---|
| `VITE_SUPABASE_URL` | Project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Publishable key |

Both values end up in the browser bundle. Never use the secret key here.

### Enabling passkeys (optional)

In Supabase, open **Authentication → Passkeys**, enable passkey authentication and set:

- **Relying Party ID**: the domain without `https://`, for example `example.vercel.app`
- **Relying Party Origins**: the full address, for example `https://example.vercel.app`

Users then sign in once with their password and turn on Face ID from the account menu. Changing the Relying Party ID later invalidates existing passkeys. Supabase still marks this feature as experimental, so password sign-in remains available.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Checks types and builds to `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm test` | Runs the unit tests |
| `npm run lint` | Runs the linter |

## Project structure

```
src/
  components/     UI components, one folder each
    ui/           shadcn/ui components
  hooks/          data loading and app state
  lib/
    budget.ts     budget calculations
    store/        data access: Supabase or browser storage
supabase/
  schema.sql      database schema and access policies
```

A component folder contains only the files it needs:

```
period-form/
  index.tsx       component
  styles.ts       Tailwind classes
  types.ts        prop types
  schema.ts       form validation
```

`npx shadcn add` creates a single file such as `ui/name.tsx`. Move it into a folder to match this structure.

## Deployment

Vercel deploys every push. Changes move through the branches with pull requests: `main` → `preprod` → `prod`.

| Branch | Environment |
|---|---|
| `main` | Development |
| `preprod` | Testing |
| `prod` | Production |

`prod` must be set as the production branch in Vercel, and both environment variables must be available to the Production and Preview environments.

To install the app on an iPhone, open the site in Safari and choose **Share → Add to Home Screen**.
