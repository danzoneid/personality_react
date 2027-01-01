# Portofolio — Yusuf Danda Purwanto

Web portofolio pribadi dibangun dengan React + Vite + Tailwind CSS.

## Stack
- React 19 + Vite 6
- Tailwind CSS 3
- Deploy: Vercel via GitHub

## Struktur penting
- `src/data/profile.js` — semua konten (biodata, skill, proyek, pengalaman, organisasi)
- `public/foto.jpg` — foto profil
- `public/cv.pdf` — file CV (ganti dengan CV terbaru)

## Cara jalankan lokal

```bash
npm install
npm run dev
```

Buka http://localhost:5173

## Deploy ke Vercel

1. Buat repo baru di GitHub, lalu push:
   ```
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/USERNAME/porto.git
   git push -u origin main
   ```
2. Buka https://vercel.com → New Project → Import repo
3. Framework: **Vite** (otomatis terdeteksi)
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Klik Deploy

## Memperbarui konten
Edit `src/data/profile.js`, push ke GitHub → Vercel auto-deploy.
# personality_react
