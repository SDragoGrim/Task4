using ItransitionTask4.Server.Services;
using OpenAI.Chat;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
builder.Services.AddCors(options =>
    options.AddDefaultPolicy(policy =>
        policy.WithOrigins("https://localhost:56993")
              .AllowAnyHeader()
              .AllowAnyMethod()));

builder.Services.AddSingleton<IHmacService, HmacService>();
builder.Services.AddSingleton<INameService, NameService>();
builder.Services.AddSingleton(_ => new ChatClient(
    builder.Configuration["OpenAI:Model"],
    builder.Configuration["OpenAI:ApiKey"]
));


var app = builder.Build();

app.UseDefaultFiles();
app.UseStaticFiles();

app.UseCors();
app.UseAuthorization();

app.MapControllers();

app.MapFallbackToFile("/index.html");

app.Run();

