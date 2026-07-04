# Broker Helper

A private mobile-first real estate broker tool for managing properties, clients, and daily tasks. Built with React + Vite + Tailwind CSS + shadcn UI.

## Features

- 🏠 **Properties** — Add/edit with photos, videos, rent, deposit, BHK, owner details. Filter by status and BHK. Call/WhatsApp owner, open in Google Maps, share on WhatsApp.
- 👥 **Clients** — Manage clients with budget, preferred area, reminder dates. Call/WhatsApp direct from list.
- ✅ **Today's Work** — Tasks for today + overdue tasks. Link tasks to clients and properties. Call/WhatsApp client directly from task.
- 🔍 **Search** — Instant search across properties and clients.
- 🌐 **3 Languages** — English, Hindi (हिंदी), Gujarati (ગુજરાતી). Persisted across sessions.
- 📱 **Mobile-first** — Designed for Android/iPhone. All touch targets 44px+. Works as a home-screen PWA.

## Data Storage

All data is stored in **localStorage** — no backend, no login, no cloud. Data stays on the device/browser where it was entered.

## Tech Stack

- [React 19](https://react.dev)
- [Vite 7](https://vitejs.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com) (Radix UI primitives)
- [wouter](https://github.com/molefrog/wouter) (routing)
- [lucide-react](https://lucide.dev) (icons)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
```

Output goes to `dist/`. Deploy the `dist/` folder to any static host.

## Deploy on Vercel

1. Push this folder to a GitHub repository
2. Import the repo in [vercel.com](https://vercel.com)
3. Vercel auto-detects Vite — no extra config needed
4. The included `vercel.json` handles SPA client-side routing

## Deploy on Netlify

1. Push to GitHub
2. Import in Netlify, set **Build command** to `npm run build` and **Publish directory** to `dist`
3. Add a `_redirects` file to `public/` with: `/* /index.html 200`

## Project Structure

```
src/
├── components/
│   ├── BottomNav.tsx        # Persistent bottom navigation
│   ├── ConfirmDialog.tsx    # Reusable delete confirmation
│   └── ui/                  # shadcn UI components
├── lib/
│   ├── i18n.tsx             # Translations (EN/HI/GU) + LanguageProvider
│   ├── storage.ts           # localStorage read/write helpers
│   └── utils.ts             # cn() utility
├── pages/
│   ├── Dashboard.tsx        # Home with stats and quick actions
│   ├── PropertyList.tsx     # Property list with status+BHK filter
│   ├── PropertyForm.tsx     # Add/edit property form with photo+video upload
│   ├── PropertyDetail.tsx   # Property detail with lightbox, call, maps, share
│   ├── ClientList.tsx       # Client list with reminder highlighting
│   ├── ClientForm.tsx       # Add/edit client form
│   ├── Tasks.tsx            # Today's tasks + overdue tasks
│   └── Search.tsx           # Cross-search properties and clients
├── App.tsx                  # Router and providers
├── main.tsx                 # Entry point
└── index.css                # Tailwind + CSS variables
```
