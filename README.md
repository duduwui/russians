# Spacestack — Agency Website

Production monorepo for **Spacestack**, structured with a **React + Vite** frontend and a **Laravel (PHP) + PostgreSQL** API backend.

## Project Structure

```text
spacestack/
├── frontend/                 # React + Vite SPA
│   ├── public/               # Static assets
│   ├── src/
│   │   ├── components/       # Reusable UI (Navbar, Footer, ScrambledText, ShinyText, etc.)
│   │   ├── data/             # Structured content (services, pricing, case studies, blog)
│   │   ├── pages/            # Route pages (Home, About, Services, Pricing, Blog, Contact)
│   │   ├── styles/           # Global design tokens & responsive CSS
│   │   ├── App.jsx           # Router & layout shell
│   │   └── main.jsx          # Entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js        # Proxies /api -> Laravel backend
│
└── backend/                  # Laravel (PHP) + PostgreSQL API
    ├── app/
    │   ├── Http/
    │   │   ├── Controllers/Api/ContactController.php
    │   │   └── Requests/StoreContactRequest.php
    │   └── Models/ContactInquiry.php
    ├── config/cors.php
    ├── database/migrations/
    ├── routes/api.php
    ├── .env.example          # Pre-configured for PostgreSQL (pgsql)
    └── composer.json
```

## Local Development

### 1. Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
Runs at `http://localhost:5173`. API calls to `/api/*` are proxied to `http://127.0.0.1:8000`.

### 2. Backend (Laravel + PostgreSQL)
Requires PHP 8.2+, Composer, and PostgreSQL.
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```
Runs at `http://127.0.0.1:8000`.
