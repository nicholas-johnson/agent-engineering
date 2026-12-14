using System.Globalization;
using Overtime;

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

// The extra pay owed for the shift file, worked out by the overtime rules ported from overtime.vbs.
app.MapGet("/overtime", () =>
{
    var payments = OvertimeCalculator.CalculatePayments(File.ReadAllText(shiftsPath))
        .Select(payment => new
        {
            name = payment.Name,
            week = payment.Week.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture),
            hours = (double)payment.Hours,
            rate = (double)payment.Rate,
            pay = payment.Pay,
        });
    return Results.Ok(payments);
});

app.Run("http://127.0.0.1:5080");
