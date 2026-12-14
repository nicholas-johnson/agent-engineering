using System.Globalization;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

var shiftsPath = Path.Combine(builder.Environment.ContentRootPath, "shifts.csv");

app.MapGet("/shifts", () =>
{
    var shifts = File.ReadAllLines(shiftsPath)
        .Skip(1)
        .Where(line => !string.IsNullOrWhiteSpace(line))
        .Select(line =>
        {
            var parts = line.Split(',');
            var date = DateTime.ParseExact(parts[1], "dd/MM/yyyy", CultureInfo.InvariantCulture);
            return new
            {
                name = parts[0],
                date = date.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture),
                hours = double.Parse(parts[2], CultureInfo.InvariantCulture),
            };
        });
    return Results.Ok(shifts);
});

app.Run("http://127.0.0.1:5080");
