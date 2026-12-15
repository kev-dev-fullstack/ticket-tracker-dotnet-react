using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<TicketDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("Default") ?? "Data Source=mitt.db"));

builder.Services.AddCors(options =>
{
    options.AddPolicy("client", policy => policy
        .WithOrigins("http://localhost:5173")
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
    if (string.IsNullOrWhiteSpace(request.Title))
    {
        return Results.BadRequest(new { error = "Titel krävs." });
    }

    var ticket = new TicketEntity { Title = request.Title.Trim(), Customer = "Du", Priority = "Normal", Status = "Nya" };
    database.Tickets.Add(ticket);
    await database.SaveChangesAsync();
    return Results.Created($"/api/tickets/{ticket.Id}", ticket);
});

app.Run();

record CreateTicketRequest(string Title);

class TicketEntity
{
    public int Id { get; set; }
    public required string Title { get; set; }
    public required string Customer { get; set; }
    public required string Priority { get; set; }
    public required string Status { get; set; }
}

class TicketDbContext(DbContextOptions<TicketDbContext> options) : DbContext(options)
{
    public DbSet<TicketEntity> Tickets => Set<TicketEntity>();
}

