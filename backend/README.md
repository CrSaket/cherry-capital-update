# Cherry Capital Backend

Node.js + Express + Prisma + PostgreSQL API. Handles auth (register/login) and application CRUD. Use this to replace Base44.

## Why this stack

- **Same language as frontend** (JavaScript) – one codebase mindset, easy to share types later.
- **Prisma** – type-safe DB access, migrations, no raw SQL to start.
- **PostgreSQL** – robust, free tiers on Neon / Supabase / Railway.
- **Express** – simple, well-known, easy to host anywhere.

## Quick start

### 1. Install dependencies

```bash
cd backend
npm install
```

### 2. Database

Create a PostgreSQL database (e.g. [Neon](https://neon.tech) or [Supabase](https://supabase.com) free tier).

Copy env example and set your URL:

```bash
cp .env.example .env
# Edit .env: set DATABASE_URL and JWT_SECRET
```

Create tables:

```bash
npx prisma generate
npx prisma db push
```

(Use `npx prisma migrate dev` if you prefer migrations.)

### 3. Run the API

```bash
npm run dev
```

API base URL: `http://localhost:3001`

### 4. Create an admin user (optional)

Use Prisma Studio or a one-off script:

```bash
npx prisma studio
# Create a user, set role = "admin"
# Or hash a password (e.g. with bcrypt in Node) and insert into users
```

Or register via `POST /api/auth/register`, then in DB set that user’s `role` to `admin`.

---

## API reference

### Auth

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | `{ email, password, firstName?, lastName? }` | Create account |
| POST | `/api/auth/login` | `{ email, password }` | Login; returns `{ user, token }` |
| GET | `/api/auth/me` | — | Current user (header: `Authorization: Bearer <token>`) |

### Applications

All application routes require header: `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/applications` | List applications (user: own; admin: all) |
| POST | `/api/applications` | Create draft or update (body: `id?`, `teamId?`, `companyName?`, `status?`, `formData`) |
| GET | `/api/applications/:id` | Get one application |
| PATCH | `/api/applications/:id` | Update (user: own draft/formData; admin: status) |

Application `status` values: `draft` | `submitted` | `pending` | `under_review` | `accepted` | `rejected`.

---

## Frontend migration (off Base44)

1. **Env**  
   In the Vite app, add something like:
   ```env
   VITE_API_URL=http://localhost:3001
   ```

2. **API client**  
   Add a small client (e.g. `src/api/client.js`) that:
   - Uses `VITE_API_URL` for base URL.
   - Sends `Authorization: Bearer <token>` (store token in memory or localStorage after login).
   - Exposes:
     - `auth.register({ email, password, firstName, lastName })`
     - `auth.login({ email, password })`
     - `auth.me()` (GET /api/auth/me)
     - `applications.list()`, `applications.create(data)`, `applications.update(id, data)`, `applications.get(id)`.

3. **Replace Base44 usage**  
   - **Login.jsx** – call your `auth.login`, store token, then `auth.me()` for user.
   - **CreateAccount.jsx** – call your `auth.register`.
   - **AuthContext** – use your `auth.me()` and token instead of Base44; remove Base44 auth checks.
   - **Apply.jsx** – save drafts and submit via your `applications.create` / `applications.update` (send `formData` + `companyName`, `teamId`, `status`).
   - **Dashboard.jsx** – use `applications.list()` and `applications.update(id, { status })` for admin.
   - **Layout.jsx** – “current user” and “has application” from your API (e.g. `auth.me()` and `applications.list()`).

4. **Remove Base44**  
   Uninstall `@base44/sdk`, delete `src/api/base44Client.js` and `src/lib/app-params.js` (or keep only what you still need), and remove any Base44 config from the frontend.

---

## Deployment

- **Backend**: Railway, Render, Fly.io, or any Node host. Set `DATABASE_URL`, `JWT_SECRET`, and `FRONTEND_ORIGIN` (your production frontend URL).
- **Database**: Use the same PostgreSQL (Neon/Supabase/Railway) in production; avoid SQLite in production.
- **Frontend**: Keep Vite app on Vercel/Netlify; set `VITE_API_URL` to your deployed API URL.
