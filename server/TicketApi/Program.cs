using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
const int maxTitleLength = 200;

var corsOrigins = builder.Configuration["CORS_ORIGINS"]?
    .Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);

if (corsOrigins is null || corsOrigins.Length == 0)
{
    corsOrigins = ["http://localhost:5173"];
}

builder.Services.AddDbContext<TicketDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("Default") ?? "Data Source=mitt.db"));

builder.Services.AddCors(options =>
{
    options.AddPolicy("client", policy => policy
        .WithOrigins(corsOrigins)
        .AllowAnyHeader()
        .AllowAnyMethod());
});

var app = builder.Build();
app.UseCors("client");

using (var scope = app.Services.CreateScope())
{
    var database = scope.ServiceProvider.GetRequiredService<TicketDbContext>();
    await database.Database.EnsureCreatedAsync();
    if (!await database.Tickets.AnyAsync())
    {
        database.Tickets.AddRange(
            new TicketEntity { Title = "Kan inte logga in efter lösenordsbyte", Customer = "Alva Berg", Priority = "Hög", Status = "Nya" },
            new TicketEntity { Title = "Exporten saknar kolumnen för team", Customer = "Noah Lind", Priority = "Normal", Status = "Nya" },
            new TicketEntity { Title = "Uppdatera fakturaadress", Customer = "Mira Ek", Priority = "Normal", Status = "Pågår" },
            new TicketEntity { Title = "Webhook återkopplar 404", Customer = "Elias Holm", Priority = "Låg", Status = "Klart" });
        await database.SaveChangesAsync();
    }
}

app.MapGet("/api/health", () => Results.Ok(new { status = "ok" }));
app.MapGet("/api/tickets", async (TicketDbContext database) =>
    Results.Ok(await database.Tickets.OrderByDescending(ticket => ticket.Id).ToListAsync()));
app.MapPost("/api/tickets", async (CreateTicketRequest request, TicketDbContext database) =>
{
    var title = request.Title?.Trim();

    if (string.IsNullOrWhiteSpace(title))
    {
        return Results.BadRequest(new { error = "Titel krävs." });
    }

    if (title.Length > maxTitleLength)
    {
        return Results.BadRequest(new { error = $"Titeln får vara högst {maxTitleLength} tecken." });
    }

    var ticket = new TicketEntity { Title = title, Customer = "Du", Priority = "Normal", Status = "Nya" };
    database.Tickets.Add(ticket);
    await database.SaveChangesAsync();
    return Results.Created($"/api/tickets/{ticket.Id}", ticket);
});

app.Run();

record CreateTicketRequest(string Title);

class TicketEntity
{
    public int Id { get; set; }

    [MaxLength(200)]
    public required string Title { get; set; }
    public required string Customer { get; set; }
    public required string Priority { get; set; }
    public required string Status { get; set; }
}

class TicketDbContext(DbContextOptions<TicketDbContext> options) : DbContext(options)
{
    public DbSet<TicketEntity> Tickets => Set<TicketEntity>();
}

