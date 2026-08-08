# FAST — Frontend

Frontend v1 **FAST** (Forum Alumni Telkom University), dibangun dengan Next.js (App Router, TypeScript) sesuai spesifikasi desain internal (DESIGN.md v1.1).

> Repo backend (Go): [fast-backend](https://github.com/ratrifa/fast-backend)

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router) + React 19 + TypeScript
- [lucide-react](https://lucide.dev) — satu-satunya library ikon
- CSS Modules + satu stylesheet global (`app/globals.css`) — tanpa Tailwind, tanpa CSS-in-JS, tanpa webfont

## Menjalankan

```bash
npm install
npm run dev      # development — http://localhost:3000
npm run build    # production build
npm run start    # menjalankan hasil build
npm run lint     # ESLint
```

## Catatan implementasi

- **Tanpa backend** — seluruh halaman berjalan dengan mock data di sisi klien. Data dan konfigurasi ada di `lib/` (`lib/config.ts` berisi `electionPhase`; ubah nilainya untuk melihat hero, navigasi, dan halaman Voting beradaptasi per fase pemilihan).
- **Styling** — satu stylesheet global `app/globals.css` (token desain + pola komponen bersama) plus CSS Modules per halaman. System font stack (Arial/Helvetica + system monospace, weight 400/700 saja).
- **Ikon** — hanya `lucide-react`. Tanpa emoji di UI.
- **Bahasa** — seluruh UI Bahasa Indonesia (scope v1).
- Ilustrasi hero adalah fallback development berbasis CSS; akan diganti SVG production dari Product Design.

## Struktur

```
frontend/
├── app/          # halaman: beranda, berita (+detail), direktori, voting (+surat suara 4 langkah),
│                 #   registrasi (5 langkah), masuk, dashboard, bantuan, tentang
├── components/   # komponen bersama (Button, StatusBadge, Alert, Stepper, SectionHeading,
│                 #   ServiceCard, SecurityContextPanel, FormField, HeroIllustration, SiteHeader, SiteFooter)
├── lib/          # mock data (berita, direktori, kandidat, FAQ) dan konfigurasi fase pemilihan
└── public/       # aset statis
```
