using Microsoft.AspNetCore.Antiforgery;
using Tacit.Brand.Sample;
using Tacit.Brand.Sample.Components;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddRazorComponents().AddInteractiveServerComponents();
// Dane w pamięci, wspólne dla stron statycznych i interaktywnych. Znikają po restarcie.
builder.Services.AddSingleton<ClientStore>();

var app = builder.Build();

// Nieznany adres w statycznym SSR: odpowiedź 404 z treścią strony /not-found (TacitErrorPage).
app.UseStatusCodePagesWithReExecute("/not-found", createScopeForStatusCodePages: true);
app.UseAntiforgery();
app.MapStaticAssets();
app.MapRazorComponents<App>().AddInteractiveServerRenderMode();

// Pokaz TacitLogoutButton: sample nie ma logowania, więc wylogowanie tylko sprawdza token i wraca na stronę główną.
app.MapPost("/logout", async (HttpContext context, IAntiforgery antiforgery) =>
{
    // Bez ważnego tokenu (np. formularz z obcej strony) 400, nie wylogowanie.
    if (!await antiforgery.IsRequestValidAsync(context))
        return Results.BadRequest();
    return Results.LocalRedirect("~/");
});

app.Run();
