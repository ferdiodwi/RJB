# RJB Garage

Template Next.js (`src/landing/`) untuk bengkel motor RJB Garage (modifikasi, reparasi, tune up / bore up mesin, dan kelistrikan), disusun mengikuti kontrak `CMS-SITE` template engine.

## Menjalankan Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Struktur CMS Template

- `src/landing/index.tsx` — Entry renderer (`Landing`)
- `src/landing/styles.css` — Styling scoped di bawah `.rjb-landing`
- `src/landing/content/site.ts` — Konten halaman, section, block, dan item (tanpa import & tanpa field server `id`)
- `src/landing/components/*.tsx` — Komponen section yang terikat lewat `bind()`
- `src/landing/gsap/use-page-motion.ts` — Hook animasi GSAP + ScrollTrigger
- `src/landing/assets/` & `public/assets/` — Aset gambar/SVG lokal
