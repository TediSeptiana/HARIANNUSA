# HARIANNUSA

Portal berita modern berbasis web yang menyajikan informasi dan berita terkini melalui antarmuka yang responsif, interaktif, dan mudah digunakan.

## Tentang

**HARIANNUSA** adalah proyek portal berita yang dikembangkan dengan pendekatan frontend dan backend terpisah.

Website ini dirancang untuk menampilkan berbagai berita berdasarkan kategori, pencarian, artikel, serta data berita yang diperoleh melalui API.

## Fitur

* Beranda dengan berita utama
* Daftar berita terkini
* Detail artikel berita
* Kategori berita
* Pencarian berita
* Breaking news
* Trending news
* Responsive design
* Animasi dan interaksi berbasis JavaScript
* Backend REST API
* Integrasi NewsAPI
* CORS configuration
* Rate limiting
* Security headers menggunakan Helmet
* Service Worker untuk kebutuhan web modern

## Teknologi

### Frontend

* HTML5
* CSS3
* JavaScript
* Fetch API
* Service Worker

### Backend

* Node.js
* TypeScript
* Fastify
* Undici
* NewsAPI
* `@fastify/cors`
* `@fastify/helmet`
* `@fastify/rate-limit`

## Struktur Project

```text
HARIANNUSA/
├── index.html
├── article.html
├── category.html
├── search.html
├── css/
│   └── style.css
├── js/
│   ├── config.js
│   ├── api.js
│   ├── utils.js
│   ├── components.js
│   ├── motion.js
│   ├── home.js
│   ├── article.js
│   ├── category.js
│   └── search.js
├── sw.js
│
└── backend/
    ├── src/
    │   ├── app.ts
    │   ├── config/
    │   ├── modules/
    │   └── shared/
    ├── package.json
    └── .env.example
```

> Struktur dapat berubah selama proses pengembangan.

## Menjalankan Project

### Backend

Masuk ke direktori backend:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Buat file `.env` berdasarkan `.env.example`:

```bash
cp .env.example .env
```

Kemudian masukkan API key NewsAPI:

```env
NEWS_API_KEY=Your_API_Key_NewsAPI
NEWS_API_BASE_URL=https://newsapi.org/v2
PORT=3000
HOST=0.0.0.0
NODE_ENV=development
```

Jalankan development server:

```bash
npm run dev
```

Backend akan berjalan pada:

```text
http://localhost:3000
```

Health check:

```text
http://localhost:3000/health
```

### Frontend

Frontend dapat dijalankan menggunakan **VS Code Live Server**.

```text
http://localhost:5500/index.html
```

Pastikan backend sudah berjalan sebelum mengakses fitur yang membutuhkan API.

## API

Endpoint utama:

```text
GET /api/v1/news/everything
```

Contoh:

```text
GET http://localhost:3000/api/v1/news/everything?q=indonesia
```

## Environment Variables

Gunakan `.env.example` sebagai template:

```env
NEWS_API_KEY=Your_API_Key_NewsAPI
NEWS_API_BASE_URL=https://newsapi.org/v2
PORT=3000
HOST=0.0.0.0
NODE_ENV=development
```

**Jangan pernah memasukkan API key asli ke dalam repository.**

File `.env` sudah diatur agar tidak ikut di-commit melalui `.gitignore`.

## Security

Project menggunakan beberapa mekanisme keamanan pada backend:

* CORS
* Helmet
* Rate limiting
* Environment variables untuk credential
* Pemisahan API key dari frontend

API key NewsAPI hanya digunakan oleh backend dan tidak disimpan di kode frontend.

## Development

Project ini masih dalam tahap pengembangan. Struktur, fitur, desain, dan arsitektur dapat berubah seiring proses pengembangan.

## License

MIT
