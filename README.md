# next-dashboard-starter

> Production-ready Next.js 15 admin dashboard. Clone, customize, ship.

![Next.js 15](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript 5.7](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss)
![App Router](https://img.shields.io/badge/App_Router-enabled-8B5CF6?style=flat-square)

## Preview

![ Demo](.github/demo.gif)

---

## Features

- **Next.js 15 App Router** — Server Components by default, client components where needed
- **TypeScript 5.7 strict mode** — Full type safety end to end
- **Tailwind CSS v4** — Via `@tailwindcss/postcss`, no config file required
- **Dark theme** — `gray-950` / `gray-900` palette with indigo accent
- **Sidebar navigation** — Fixed desktop sidebar with active-state highlighting; bottom nav on mobile
- **KPI cards** — Metric cards with trend badges (up / down) and icons
- **Data table** — Sortable, searchable, paginated table component
- **Users page** — Avatar + name, role badges, status badges, action buttons
- **Analytics page** — CSS bar charts, traffic source progress bars, top pages table
- **Settings page** — Tabbed form: Profile, Notifications, Appearance, Security
- **Reusable UI atoms** — `Button`, `Badge`, `Input`, `Card`, `Avatar`
- **Zero external UI library** — Pure Tailwind, no shadcn, no MUI

---

## Quick Start

```bash
# 1. Clone
git clone https://github.com/mariotavarez/next-dashboard-starter.git
cd next-dashboard-starter

# 2. Install dependencies
npm install        # or pnpm install / bun install

# 3. Run the dev server
npm run dev

# 4. Open http://localhost:3000
```

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout — sidebar + topbar
│   ├── page.tsx             # Redirects to /dashboard
│   ├── dashboard/page.tsx   # KPI cards + recent activity + top users
│   ├── users/page.tsx       # Searchable, paginated users table
│   ├── analytics/page.tsx   # Bar charts, traffic sources, top pages
│   └── settings/page.tsx    # Tabbed settings form
├── components/
│   ├── ui/                  # Button, Badge, Input, Card, Avatar
│   ├── layout/              # Sidebar, TopBar, PageHeader
│   └── dashboard/           # KpiCard, RecentActivity, DataTable
├── data/
│   └── mockData.ts          # Mock users, KPIs, activity items
└── types/
    └── index.ts             # Shared TypeScript interfaces
```

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start local dev server at `http://localhost:3000` |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |

---

## Tech Stack

| Package | Version |
|---------|---------|
| next | ^15.0.0 |
| react | ^19.0.0 |
| typescript | ^5.7.0 |
| tailwindcss | ^4.1.0 |
| @tailwindcss/postcss | ^4.1.0 |
| lucide-react | ^0.344.0 |
| clsx | ^2.1.0 |

---

## Customization

1. **Colors** — Edit the Tailwind utility classes in components. The accent is `indigo-500/600`; swap to any Tailwind color.
2. **Nav items** — Update the `navItems` array in `src/components/layout/Sidebar.tsx`.
3. **Mock data** — Replace `src/data/mockData.ts` with real API calls.
4. **Auth** — Drop in [NextAuth.js](https://next-auth.js.org/) or [Clerk](https://clerk.com/) and protect routes via middleware.

---

## License

MIT © [Mario Tavarez](https://github.com/mariotavarez)
