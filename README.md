# Aburaya Chronicle — *Spirited Away* Interactive Storyteller

Proyek studi eksplorasi **creative web storytelling** bertema *Spirited Away (千と千尋の神隠し)* menggunakan aset *still frame* resmi dari **Studio Ghibli**, dibangun dengan arsitektur modern yang terinspirasi dari [gran-burger.com](https://gran-burger.com).

## Tech Stack (Setara `gran-burger.com`)

| Lapisan | Teknologi | Peran di Proyek |
| :--- | :--- | :--- |
| **Framework** | **Astro 7 (`output: 'static'`)** | Static Site Generator tanpa runtime React/Vue di browser |
| **Styling** | **Tailwind CSS v4 (`@tailwindcss/vite`)** | Token warna washi/vermilion, `clip-path` poligonal, animasi responsif |
| **Motion & Scroll** | **GSAP + ScrollTrigger + Lenis** | Opening curtain, horizontal pinned 5 babak, parallax dossier, smooth wheel |
| **Shader Grafis** | **Raw WebGL + GLSL Fragment Shader** | Kanvas sapuan tinta anisotropik dengan 16-bit RG ping-pong FBO state (tanpa Three.js) |
| **Carousel** | **Embla Carousel + Autoplay** | Di-*lazy-load* via `IntersectionObserver` sebagai chunk JS terpisah |
| **Media Pipeline** | **Astro `astro:assets` + Sharp** | Mengonversi 23 JPEG resmi Ghibli ke `.webp` responsif saat *build* |
| **Overlay Aksesibel** | **Native `<dialog>` & `<details>`** | Modal menu, lightbox galeri, dan akordeon stack tanpa library tambahan |

---

## Menjalankan Secara Lokal

```bash
# 1. Masuk ke folder proyek
cd d:\PJ-01\ghibli-storyteller

# 2. Install dependensi (jika belum)
npm install

# 3. Unduh ulang aset resmi Studio Ghibli (opsional, aset sudah tersedia di src/assets/stills/)
node scripts/fetch-stills.mjs

# 4. Jalankan development server
npm run dev

# 5. Build produksi statis ke folder dist/
npm run build

# 6. Pratinjau hasil build produksi secara lokal
npm run preview
```

---

## Panduan Deployment Statis (Folder Output: `dist`)

Karena proyek ini dikonfigurasi sebagai **Static Site (`output: 'static'`)**, seluruh halaman, CSS, JS, dan `.webp` sudah dikompilasi menjadi file statis di `dist/`.

### 1. Cloudflare Pages (Direkomendasikan)
* **Build command:** `npm run build`
* **Build output directory:** `dist`
* **Root directory:** `ghibli-storyteller` (jika repo memuat banyak folder)

### 2. Vercel
* **Framework Preset:** `Astro`
* **Build Command:** `npm run build`
* **Output Directory:** `dist`

### 3. Netlify
* **Build command:** `npm run build`
* **Publish directory:** `dist`

### 4. VPS / Nginx (Seperti arsitektur `gran-burger.com`)
Salin isi folder `dist/` ke root web server (misal `/var/www/aburaya-chronicle`), lalu arahkan blok server Nginx:

```nginx
server {
    listen 80;
    server_name example.com;
    root /var/www/aburaya-chronicle;
    index index.html;

    location /_astro/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location / {
        try_files $uri $uri/ =404;
    }
}
```

---

## Sumber & Atribusi Aset

Seluruh gambar adegan (*still frames*) diambil dari halaman resmi **Studio Ghibli** (`https://www.ghibli.jp/works/chihiro/`) sesuai ketentuan penggunaan non-komersial:

> 「常識の範囲でご自由にお使いください」 — © 2001 Studio Ghibli

Proyek ini dibuat semata-mata untuk tujuan pembelajaran desain web kreatif dan eksplorasi deployment statis non-komersial.
