# Fullstack-system för ärendehantering

En fullstack-applikation för hantering av supportärenden, byggd med React, TypeScript, ASP.NET Core och SQLite.

Applikationen ger supportteam ett tydligt arbetsflöde för att visa, organisera och skapa kundärenden.

![React](https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![ASP.NET Core](https://img.shields.io/badge/ASP.NET_Core-8-512BD4?logo=dotnet&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white)

## Översikt

Projektet visar en klient-serverapplikation med ett typat React-gränssnitt och ett REST-baserat ASP.NET Core API med SQLite som databas.

Funktioner:

- Visning av supportärenden i ett kanbanliknande arbetsflöde
- Uppdelning av ärenden efter status: nya, pågående och lösta
- Hämtning av ärendedata från backend-API:t
- Skapande av nya ärenden via ett validerat formulär
- Automatisk initiering av databasen med exempeldata
- Fallback till exempeldata i klienten om API:t inte är tillgängligt

## Teknisk stack

### Frontend

- React 19
- TypeScript
- Vite
- CSS

### Backend

- ASP.NET Core 8
- Entity Framework Core
- SQLite

## Projektstruktur

```text
.
├── client/
│   ├── src/
│   │   ├── App.tsx
│   │   └── App.css
│   └── package.json
└── server/
    └── TicketApi/
        ├── Program.cs
        ├── appsettings.json
        └── TicketApi.csproj
```

## Kom igång

### Förutsättningar

- Node.js 20 eller senare
- npm
- .NET 8 SDK

### Starta API:t

```bash
cd server/TicketApi
dotnet run
```

API:t är tillgängligt på `http://localhost:5180`.

### Starta frontend

Öppna ett andra terminalfönster:

```bash
cd client
npm install
npm run dev
```

Frontend är tillgängligt på `http://localhost:5173`.

## API

| Metod | Endpoint | Beskrivning |
| --- | --- | --- |
| `GET` | `/api/health` | Kontrollerar att API:t är tillgängligt |
| `GET` | `/api/tickets` | Hämtar alla ärenden |
| `POST` | `/api/tickets` | Skapar ett nytt ärende |

Exempel på anrop:

```bash
curl -X POST http://localhost:5180/api/tickets \
  -H "Content-Type: application/json" \
  -d '{"title":"Undersök betalningsfel"}'
```

## Konfiguration

Frontend använder `http://localhost:5180` som standard. För att ändra API-adressen skapar du filen `client/.env`:

```env
VITE_API_URL=http://localhost:5180
```

API:t tillåter som standard CORS-anrop från `http://localhost:5173`. När frontend körs på en annan origin kan du ange en eller flera kommateckenseparerade adresser via miljövariabeln `CORS_ORIGINS`:

```bash
CORS_ORIGINS=http://localhost:5173,https://example.com dotnet run
```

Entity Framework skapar automatiskt en lokal SQLite-databas med namnet `mitt.db` när API:t startar. Databasen initieras med exempelärenden om den inte innehåller några poster.

## Kvalitetskontroller

```bash
cd client
npm run lint
npm run build
```

```bash
cd server/TicketApi
dotnet build
```

## Möjliga vidareutvecklingar

Exempel på produktionsnära förbättringar:

- Autentisering och rollbaserad behörighet
- Uppdatering och borttagning av ärenden
- Kund- och teamhantering
- EF Core-migreringar
- Automatiserade enhets- och integrationstester
- CI/CD och deploymentkonfiguration
- Produktionsloggning och övervakning
