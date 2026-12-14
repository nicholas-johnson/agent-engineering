using System.Globalization;
using System.Text;

namespace Overtime;

// One line of extra pay: a person, the Monday of the week, the hours paid, the rate and the pay.
public sealed record Payment(string Name, DateOnly Week, decimal Hours, decimal Rate, decimal Pay);

// Fenwick overtime, ported from ../../../overtime/overtime.vbs.
// The rules are set out in ../../../overtime/BEHAVIOUR.md.
public static class OvertimeCalculator
{
    private const decimal WeeklyHours = 37.5m;
    private const decimal HourlyPay = 15m;
    private const decimal TimeAndAHalf = 1.5m;
    private const decimal DoubleTime = 2m;

    private static readonly DateOnly[] Holidays =
    [
        new(2026, 12, 25),
        new(2026, 12, 26),
        new(2027, 1, 1),
    ];

    private sealed class WeekHours
    {
        public decimal Ordinary;
        public decimal Double;
    }

    // Takes the whole text of a shifts file and returns the whole text of the overtime file.
    public static string Calculate(string shiftsCsv)
    {
        var output = new StringBuilder("name,week,hours,rate,pay\r\n");
        foreach (var payment in CalculatePayments(shiftsCsv))
        {
            output.Append(CultureInfo.InvariantCulture,
                $"{payment.Name},{payment.Week:dd'/'MM'/'yyyy},{payment.Hours:0.##},{payment.Rate:0.##},{payment.Pay:0.00}\r\n");
        }

        return output.ToString();
    }

    // Takes the whole text of a shifts file and returns the payments, sorted by name and then week.
    public static IReadOnlyList<Payment> CalculatePayments(string shiftsCsv)
    {
        // Ordinal order puts every capital letter before every lower-case letter, as the script did.
        var people = new SortedDictionary<string, SortedDictionary<DateOnly, WeekHours>>(StringComparer.Ordinal);

        foreach (var (name, date, worked) in ReadShifts(shiftsCsv))
        {
            if (!people.TryGetValue(name, out var weeks))
            {
                people[name] = weeks = new SortedDictionary<DateOnly, WeekHours>();
            }

            var monday = MondayOf(date);
            if (!weeks.TryGetValue(monday, out var week))
            {
                weeks[monday] = week = new WeekHours();
            }

            var hours = RoundQuarter(worked);
            if (IsDoubleTime(date))
            {
                week.Double += hours;
            }
            else
            {
                week.Ordinary += hours;
            }
        }

        var payments = new List<Payment>();
        foreach (var (name, weeks) in people)
        {
            foreach (var (monday, week) in weeks)
            {
                var overtime = week.Ordinary - WeeklyHours;
                if (overtime > 0)
                {
                    payments.Add(Pay(name, monday, overtime, TimeAndAHalf));
                }

                if (week.Double > 0)
                {
                    payments.Add(Pay(name, monday, week.Double, DoubleTime));
                }
            }
        }

        return payments;
    }

    private static IEnumerable<(string Name, DateOnly Date, decimal Hours)> ReadShifts(string shiftsCsv)
    {
        var lines = shiftsCsv.Split('\n');

        // The first line is a header, whatever it says.
        for (var i = 1; i < lines.Length; i++)
        {
            var line = lines[i].Trim();
            if (line.Length == 0)
            {
                continue;
            }

            var parts = line.Split(',');
            if (parts.Length < 3)
            {
                throw new FormatException($"Line {i + 1}: expected name,date,hours but found \"{line}\".");
            }

            yield return (parts[0], ReadDate(parts[1], i + 1), ReadHours(parts[2], i + 1));
        }
    }

    // Day, month, year as written in the file, whatever the computer's regional settings.
    private static DateOnly ReadDate(string text, int lineNumber)
    {
        var parts = text.Trim().Split('/');
        if (parts.Length == 3
            && int.TryParse(parts[0], NumberStyles.None, CultureInfo.InvariantCulture, out var day)
            && int.TryParse(parts[1], NumberStyles.None, CultureInfo.InvariantCulture, out var month)
            && int.TryParse(parts[2], NumberStyles.None, CultureInfo.InvariantCulture, out var year)
            && year is >= 1 and <= 9999
            && month is >= 1 and <= 12
            && day >= 1 && day <= DateTime.DaysInMonth(year, month))
        {
            return new DateOnly(year, month, day);
        }

        throw new FormatException($"Line {lineNumber}: \"{text}\" is not a date written as dd/mm/yyyy.");
    }

    // A full stop for the decimal point, whatever the computer's regional settings.
    private static decimal ReadHours(string text, int lineNumber)
    {
        const NumberStyles style =
            NumberStyles.AllowLeadingWhite | NumberStyles.AllowTrailingWhite |
            NumberStyles.AllowLeadingSign | NumberStyles.AllowDecimalPoint;
        if (decimal.TryParse(text, style, CultureInfo.InvariantCulture, out var hours))
        {
            return hours;
        }

        throw new FormatException($"Line {lineNumber}: \"{text}\" is not a number of hours.");
    }

    private static DateOnly MondayOf(DateOnly date) =>
        date.AddDays(-(((int)date.DayOfWeek + 6) % 7));

    private static bool IsDoubleTime(DateOnly date) =>
        date.DayOfWeek == DayOfWeek.Sunday || Holidays.Contains(date);

    // Nearest quarter hour, halves away from zero.
    private static decimal RoundQuarter(decimal hours) =>
        Math.Round(hours * 4, MidpointRounding.AwayFromZero) / 4;

    // Halves to the even penny, as VBScript's Round did.
    // Adding 0.00 makes the pay carry two decimal places, so JSON shows 120.00 and not 120.
    private static Payment Pay(string name, DateOnly monday, decimal hours, decimal rate) =>
        new(name, monday, hours, rate, Math.Round(hours * rate * HourlyPay, 2, MidpointRounding.ToEven) + 0.00m);
}
