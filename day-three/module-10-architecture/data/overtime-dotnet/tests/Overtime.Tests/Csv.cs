using System.Globalization;

namespace Overtime.Tests;

// Builds shifts files and reads overtime files, so each test shows only its rows.
internal static class Csv
{
    public const string Header = "name,week,hours,rate,pay";

    // A shifts file: the header, then one row per argument, each "name,dd/mm/yyyy,hours".
    public static string Shifts(params string[] rows) =>
        "name,date,hours\r\n" + string.Concat(rows.Select(row => row + "\r\n"));

    // The payment lines of an overtime file, after checking its header and its last line ending.
    public static string[] Payments(string overtimeCsv)
    {
        var lines = overtimeCsv.Split("\r\n");
        Assert.Equal(Header, lines[0]);
        Assert.Equal("", lines[^1]);
        return lines[1..^1];
    }

    public static string[] PaymentsFor(params string[] rows) =>
        Payments(OvertimeCalculator.Calculate(Shifts(rows)));

    // Checks the payment lines one by one, in order.
    public static void AssertLines(string[] actual, params string[] expected)
    {
        Assert.Equal(string.Join('\n', expected), string.Join('\n', actual));
    }

    // One row per day from the given Monday: the first hours on Monday, the next on Tuesday and so on.
    public static string[] FromMonday(string name, string monday, params string[] hours)
    {
        var start = DateOnly.ParseExact(monday, "dd/MM/yyyy", CultureInfo.InvariantCulture);
        Assert.Equal(DayOfWeek.Monday, start.DayOfWeek);
        return hours
            .Select((h, i) =>
                $"{name},{start.AddDays(i).ToString("dd/MM/yyyy", CultureInfo.InvariantCulture)},{h}")
            .ToArray();
    }
}
