Ticket Tracker (Fullstack)

Ett fullstack-ärendehanteringssystem byggt med React, TypeScript och ASP.NET Core Web API (.NET 8) med SQLite och Entity Framework Core.
(Tips: Lägg in en skärmdump av gränssnittet här när du startat appen)

Funktioner

• Visa ärenden: Hämtar och listar aktuella supportärenden från databasen.
• Skapa ärenden: Formulär med validering i både frontend och backend för att registrera nya ärenden.
• Automatisk databasinitiering: Skapar SQLite-databasen automatiskt vid uppstart och fyller den med exempeldata om den är tom.
• Hälsokontroll: Inbyggd /api/health-endpoint för statusövervakning.

Krav

• .NET 8 SDK
• Node.js 20+

Kom igång


1. Starta backend (API)

bash
cd server/MittFullstack.Api
dotnet run
Use code with caution.
API:t startar normalt på http://localhost:5180 och skapar automatiskt databasfilen mitt.db.

2. Starta frontend (Klient)

Öppna ett nytt terminalfönster och kör:
bash
cd client
npm install
npm run dev
Use code with caution.
Öppna adressen som Vite skriver ut i terminalen, vanligtvis http://localhost:5173.

Konfiguration

Klienten ansluter som standard till http://localhost:5180. Om API:t körs på en annan port kan du ange det via en .env-fil i client/:

Variabel	Standard	Beskrivning
VITE_API_URL
	http://localhost:5180	Basadress till backend-API:t


API-endpoints


Metod	Endpoint	Beskrivning	Exempel på body
GET
	/api/health	Kontrollerar att API:t är igång	–
GET
	/api/tickets	Hämtar alla ärenden	–
POST
	/api/tickets	Skapar ett nytt ärende	{ "title": "Uppdatera brandvägg" }


Projektstruktur

Show Code
Download diagram SVG

Säkerhet och vidareutveckling

Nuvarande version är anpassad för lokal utveckling och demonstration. Vid driftsättning i produktion bör följande läggas till:
• Autentisering och auktorisering: Rollbaserad åtkomstkontroll (t.ex. JWT eller ASP.NET Core Identity).
• Utökad CRUD-funktionalitet: Möjlighet att uppdatera status (PUT/PATCH) och ta bort ärenden (DELETE).
• Databasmigreringar och drift: Hantering av EF Core Migrations, HTTPS/TLS samt rate limiting.
