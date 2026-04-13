API (simple prototype)

This lightweight Node/Express API provides basic CRUD for `profiles` using a JSON file (lowdb).

Run locally:

```bash
cd api
npm install
npm start
```

Endpoints
- `GET /profiles` — list profiles
- `GET /profiles/:id` — get profile
- `POST /profiles` — create profile (body: `name`, `role`, `ageRange`, `allowedApps`)
- `PUT /profiles/:id` — update profile
- `DELETE /profiles/:id` — delete profile

This is a minimal prototype intended to be replaced by a proper DB (Postgres/SQLite) and auth in later iterations.
