namespace Overtime.Tests;

// User stories under "Working out the pay" in ../../../overtime/BEHAVIOUR.md.
// Dates used here: 07/12/2026 is a Monday, 13/12/2026 a Sunday, 25/12/2026 a Friday.
public class PayTests
{
    // As a payroll clerk, I want each shift rounded to the nearest quarter hour. (Rule 1)
    // A Sunday shift is paid in full, so the hours column shows the rounded shift.
    [Theory]
    [InlineData("4", "4")]
    [InlineData("4.1", "4")]
    [InlineData("4.12", "4")]
    [InlineData("4.125", "4.25")] // an exact half rounds up
    [InlineData("4.13", "4.25")]
    [InlineData("4.25", "4.25")]
    [InlineData("4.37", "4.25")]
    [InlineData("4.375", "4.5")] // an exact half rounds up
    [InlineData("4.6", "4.5")]
    [InlineData("4.9", "5")]
    public void A_shift_is_rounded_to_the_nearest_quarter_hour(string worked, string paid)
    {
        var payments = Csv.PaymentsFor($"A. Shah,13/12/2026,{worked}");

        var line = Assert.Single(payments);
        Assert.Equal(paid, line.Split(',')[2]);
    }

    [Fact]
    public void A_shift_that_rounds_to_nothing_earns_nothing()
    {
        Assert.Empty(Csv.PaymentsFor("A. Shah,13/12/2026,0.1"));
    }

    [Fact]
    public void Each_shift_is_rounded_before_the_week_is_added_up()
    {
        // Five shifts of 7.6 are 38 hours as worked, but 7.5 each once rounded: exactly 37.5.
        var payments = Csv.PaymentsFor(
            Csv.FromMonday("A. Shah", "07/12/2026", "7.6", "7.6", "7.6", "7.6", "7.6"));

        Assert.Empty(payments);
    }

    // As a payroll clerk, I want shifts totalled per person for each Monday-to-Sunday week. (Rules 2 and 3)
    [Fact]
    public void Shifts_in_the_same_week_are_added_together()
    {
        var payments = Csv.PaymentsFor(
            Csv.FromMonday("A. Shah", "07/12/2026", "10", "10", "10", "10"));

        Csv.AssertLines(payments,
            "A. Shah,07/12/2026,2.5,1.5,56.25");
    }

    [Fact]
    public void Shifts_either_side_of_a_Monday_belong_to_different_weeks()
    {
        // Forty hours, but thirty in one week and ten in the next.
        var payments = Csv.PaymentsFor(
            "A. Shah,10/12/2026,10",
            "A. Shah,11/12/2026,10",
            "A. Shah,12/12/2026,10",
            "A. Shah,14/12/2026,10");

        Assert.Empty(payments);
    }

    [Fact]
    public void Saturday_is_an_ordinary_day_in_the_week_that_started_on_Monday()
    {
        var payments = Csv.PaymentsFor(
            Csv.FromMonday("A. Shah", "07/12/2026", "8", "8", "8", "8", "8", "8"));

        Csv.AssertLines(payments,
            "A. Shah,07/12/2026,10.5,1.5,236.25");
    }

    [Fact]
    public void Sunday_is_the_last_day_of_the_week_not_the_first()
    {
        var payments = Csv.PaymentsFor("A. Shah,13/12/2026,4");

        Csv.AssertLines(payments,
            "A. Shah,07/12/2026,4,2,120.00");
    }

    [Fact]
    public void A_week_can_run_across_the_end_of_the_year()
    {
        // Sunday 3 January 2027 is in the week that began on Monday 28 December 2026.
        var payments = Csv.PaymentsFor("A. Shah,03/01/2027,4");

        Csv.AssertLines(payments,
            "A. Shah,28/12/2026,4,2,120.00");
    }

    [Fact]
    public void Each_person_has_their_own_total()
    {
        // Forty hours between them, twenty each.
        var payments = Csv.PaymentsFor(
        [
            .. Csv.FromMonday("A. Shah", "07/12/2026", "10", "10"),
            .. Csv.FromMonday("B. Okonkwo", "07/12/2026", "10", "10"),
        ]);

        Assert.Empty(payments);
    }

    [Fact]
    public void Names_that_differ_only_in_capitals_are_different_people()
    {
        var payments = Csv.PaymentsFor(
        [
            .. Csv.FromMonday("A. Shah", "07/12/2026", "10", "10"),
            .. Csv.FromMonday("a. shah", "07/12/2026", "10", "10"),
        ]);

        Assert.Empty(payments);
    }

    [Fact]
    public void Two_rows_for_the_same_person_and_day_both_count()
    {
        var payments = Csv.PaymentsFor(
            "A. Shah,13/12/2026,4",
            "A. Shah,13/12/2026,3");

        Csv.AssertLines(payments,
            "A. Shah,07/12/2026,7,2,210.00");
    }

    // As an employee, I want hours beyond 37.5 in a week paid at time and a half. (Rule 5)
    [Fact]
    public void Exactly_37_5_ordinary_hours_earns_no_overtime()
    {
        var payments = Csv.PaymentsFor(
            Csv.FromMonday("A. Shah", "07/12/2026", "7.5", "7.5", "7.5", "7.5", "7.5"));

        Assert.Empty(payments);
    }

    [Fact]
    public void Fewer_than_37_5_ordinary_hours_earns_no_overtime()
    {
        var payments = Csv.PaymentsFor(
            Csv.FromMonday("A. Shah", "07/12/2026", "7.5", "7.5", "7.5", "7.5", "7"));

        Assert.Empty(payments);
    }

    [Theory]
    [InlineData("7.75", "0.25", "5.62")]
    [InlineData("8", "0.5", "11.25")]
    [InlineData("9.5", "2", "45.00")]
    [InlineData("17.5", "10", "225.00")]
    public void Only_the_hours_above_37_5_are_paid_at_time_and_a_half(
        string fridayHours, string overtimeHours, string pay)
    {
        var payments = Csv.PaymentsFor(
            Csv.FromMonday("A. Shah", "07/12/2026", "7.5", "7.5", "7.5", "7.5", fridayHours));

        Csv.AssertLines(payments,
            $"A. Shah,07/12/2026,{overtimeHours},1.5,{pay}");
    }

    // As an employee, I want every hour I work on a Sunday paid at double time. (Rules 4 and 6)
    [Theory]
    [InlineData("0.25", "7.50")]
    [InlineData("4", "120.00")]
    [InlineData("12", "360.00")]
    public void Every_Sunday_hour_is_paid_at_double_time(string hours, string pay)
    {
        var payments = Csv.PaymentsFor($"A. Shah,13/12/2026,{hours}");

        Csv.AssertLines(payments,
            $"A. Shah,07/12/2026,{hours},2,{pay}");
    }

    [Fact]
    public void Sundays_in_different_weeks_are_paid_separately()
    {
        var payments = Csv.PaymentsFor(
            "A. Shah,13/12/2026,4",
            "A. Shah,20/12/2026,6");

        Csv.AssertLines(payments,
            "A. Shah,07/12/2026,4,2,120.00", "A. Shah,14/12/2026,6,2,180.00");
    }

    // As an employee, I want every hour I work on Christmas Day, Boxing Day or New Year's Day
    // paid at double time. (Rules 4 and 6)
    [Theory]
    [InlineData("25/12/2026", "21/12/2026")] // Christmas Day, a Friday
    [InlineData("26/12/2026", "21/12/2026")] // Boxing Day, a Saturday
    [InlineData("01/01/2027", "28/12/2026")] // New Year's Day, a Friday
    public void Every_hour_on_a_listed_holiday_is_paid_at_double_time(string holiday, string week)
    {
        var payments = Csv.PaymentsFor($"B. Okonkwo,{holiday},6");

        Csv.AssertLines(payments,
            $"B. Okonkwo,{week},6,2,180.00");
    }

    [Theory]
    [InlineData("24/12/2026")] // Christmas Eve, a Thursday
    [InlineData("28/12/2026")] // the Monday after Boxing Day
    [InlineData("31/12/2026")] // New Year's Eve, a Thursday
    [InlineData("02/01/2027")] // a Saturday
    [InlineData("01/01/2026")] // New Year's Day in a year that is not listed, a Thursday
    [InlineData("25/12/2027")] // Christmas Day in a year that is not listed, a Saturday
    public void Days_that_are_not_listed_are_ordinary(string date)
    {
        Assert.Empty(Csv.PaymentsFor($"B. Okonkwo,{date},6"));
    }

    [Fact]
    public void Holiday_hours_and_Sunday_hours_in_one_week_make_one_double_time_line()
    {
        // Friday 25, Saturday 26 and Sunday 27 December 2026.
        var payments = Csv.PaymentsFor(
            "B. Okonkwo,25/12/2026,6",
            "B. Okonkwo,26/12/2026,5",
            "B. Okonkwo,27/12/2026,4");

        Csv.AssertLines(payments,
            "B. Okonkwo,21/12/2026,15,2,450.00");
    }

    // As a finance manager, I want double-time hours kept out of the 37.5-hour total. (Rule 7)
    [Fact]
    public void Sunday_hours_do_not_push_the_week_over_37_5()
    {
        // 35 ordinary hours and 8 on Sunday: 43 worked, but no time and a half.
        var payments = Csv.PaymentsFor(
        [
            .. Csv.FromMonday("A. Shah", "07/12/2026", "7", "7", "7", "7", "7"),
            "A. Shah,13/12/2026,8",
        ]);

        Csv.AssertLines(payments,
            "A. Shah,07/12/2026,8,2,240.00");
    }

    [Fact]
    public void Holiday_hours_do_not_push_the_week_over_37_5()
    {
        // Monday 21 to Thursday 24 December at 9 hours, then 8 on Christmas Day.
        var payments = Csv.PaymentsFor(
            Csv.FromMonday("A. Shah", "21/12/2026", "9", "9", "9", "9", "8"));

        Csv.AssertLines(payments,
            "A. Shah,21/12/2026,8,2,240.00");
    }

    [Fact]
    public void A_week_can_earn_both_time_and_a_half_and_double_time()
    {
        var payments = Csv.PaymentsFor(
        [
            .. Csv.FromMonday("A. Shah", "07/12/2026", "8", "8", "8", "8", "7.5"),
            "A. Shah,13/12/2026,4",
        ]);

        Csv.AssertLines(payments,
            "A. Shah,07/12/2026,2,1.5,45.00", "A. Shah,07/12/2026,4,2,120.00");
    }

    // As a payroll clerk, I want pay shown to the penny. (Rules 8 and 9)
    [Theory]
    [InlineData("0.5", "15.00")]
    [InlineData("1", "30.00")]
    [InlineData("6.25", "187.50")]
    [InlineData("40", "1200.00")] // no thousands separator
    public void Pay_is_hours_times_rate_times_15_with_two_decimal_places(string hours, string pay)
    {
        var payments = Csv.PaymentsFor($"A. Shah,13/12/2026,{hours}");

        Csv.AssertLines(payments,
            $"A. Shah,07/12/2026,{hours},2,{pay}");
    }

    // The script rounds a half penny to the even penny, as VBScript's Round does.
    // Overtime of 0.25 hours is 5.625, of 0.75 is 16.875, of 1.25 is 28.125.
    [Theory]
    [InlineData("7.75", "0.25", "5.62")]
    [InlineData("8.25", "0.75", "16.88")]
    [InlineData("8.75", "1.25", "28.12")]
    [InlineData("9.25", "1.75", "39.38")]
    public void A_half_penny_rounds_to_the_even_penny(
        string fridayHours, string overtimeHours, string pay)
    {
        var payments = Csv.PaymentsFor(
            Csv.FromMonday("A. Shah", "07/12/2026", "7.5", "7.5", "7.5", "7.5", fridayHours));

        Csv.AssertLines(payments,
            $"A. Shah,07/12/2026,{overtimeHours},1.5,{pay}");
    }

    [Theory]
    [InlineData("4", "4")]
    [InlineData("4.0", "4")]
    [InlineData("4.50", "4.5")]
    [InlineData("4.25", "4.25")]
    public void Hours_are_written_without_trailing_zeros(string worked, string written)
    {
        var payments = Csv.PaymentsFor($"A. Shah,13/12/2026,{worked}");

        Assert.Equal(written, Assert.Single(payments).Split(',')[2]);
    }
}
