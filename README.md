# Mitt fullstack-system

En första fullstack-start med React + TypeScript och ASP.NET Core Web API.

## Struktur

- `client/` - React-klient byggd med Vite
- `server/MittFullstack.Api/` - ASP.NET Core API med SQLite och Entity Framework Core

## Starta klienten

```bash
cd client
npm install
npm run dev
```

Klienten finns sedan på http://localhost:5173.

## Starta API:t

Installera .NET 8 SDK och kör:

```bash
cd server/MittFullstack.Api
dotnet run
```

API:t skapar automatiskt databasen `mitt.db` och lägger in exempelärenden första gången det startas.

API-endpoints:

- `GET /api/health`
- `GET /api/tickets`
- `POST /api/tickets` med `{ "title": "..." }`

Klienten försöker automatiskt ansluta till API:t på `http://localhost:5180`. Ändra adressen med `VITE_API_URL` om API:t kör på en annan port.

Nästa steg för produktion är autentisering, roller, migrationshantering och deployment.
