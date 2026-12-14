using System.Globalization;

namespace Overtime.Tests;

// User stories under "Reading the result" in ../../../overtime/BEHAVIOUR.md.
public class ResultTests
{
    // As a payroll clerk, I want the output sorted by name and then by week. (Rule 10)
    [Fact]
    public void People_are_listed_in_name_order_whatever_the_order_of_the_shifts()
    {
        var payments = Csv.PaymentsFor(
            "C. Diaz,13/12/2026,1",
            "A. Shah,13/12/2026,1",
            "B. Okonkwo,13/12/2026,1");

        Csv.AssertLines(payments,
            "A. Shah,07/12/2026,1,2,30.00",
            "B. Okonkwo,07/12/2026,1,2,30.00",
            "C. Diaz,07/12/2026,1,2,30.00");
    }

    [Fact]
    public void Capital_letters_sort_before_lower_case_letters()
    {
        var payments = Csv.PaymentsFor(
            "a. shah,13/12/2026,1",
            "B. Okonkwo,13/12/2026,1",
            "A. Shah,13/12/2026,1");

        Csv.AssertLines(payments,
            "A. Shah,07/12/2026,1,2,30.00",
            "B. Okonkwo,07/12/2026,1,2,30.00",
            "a. shah,07/12/2026,1,2,30.00");
    }

    [Fact]
    public void A_persons_weeks_are_listed_oldest_first()
    {
        // As text "04/01/2027" comes before "28/12/2026". As dates it comes after.
        var payments = Csv.PaymentsFor(
            "A. Shah,10/01/2027,1",
            "A. Shah,13/12/2026,1",
            "A. Shah,03/01/2027,1");

        Csv.AssertLines(payments,
            "A. Shah,07/12/2026,1,2,30.00",
            "A. Shah,28/12/2026,1,2,30.00",
            "A. Shah,04/01/2027,1,2,30.00");
    }

    [Fact]
    public void All_of_one_persons_weeks_come_before_the_next_person()
    {
        var payments = Csv.PaymentsFor(
            "B. Okonkwo,13/12/2026,1",
            "A. Shah,20/12/2026,1",
            "A. Shah,13/12/2026,1");

        Csv.AssertLines(payments,
            "A. Shah,07/12/2026,1,2,30.00",
            "A. Shah,14/12/2026,1,2,30.00",
            "B. Okonkwo,07/12/2026,1,2,30.00");
    }

    [Fact]
    public void Within_a_week_time_and_a_half_comes_before_double_time()
    {
        // The Sunday row is first in the file and still comes second in the result.
        var payments = Csv.PaymentsFor(
        [
            "A. Shah,13/12/2026,4",
            .. Csv.FromMonday("A. Shah", "07/12/2026", "8", "8", "8", "8", "7.5"),
        ]);

        Csv.AssertLines(payments,
            "A. Shah,07/12/2026,2,1.5,45.00", "A. Shah,07/12/2026,4,2,120.00");
    }

    // As a payroll clerk, I want people with no extra pay left out.
    [Fact]
    public void A_person_with_no_extra_pay_is_left_out()
    {
        var payments = Csv.PaymentsFor(
            "A. Shah,07/12/2026,8",
            "B. Okonkwo,13/12/2026,1");

        Csv.AssertLines(payments,
            "B. Okonkwo,07/12/2026,1,2,30.00");
    }

    [Fact]
    public void A_week_with_no_extra_pay_is_left_out()
    {
        var payments = Csv.PaymentsFor(
            "A. Shah,07/12/2026,8",
            "A. Shah,20/12/2026,1");

        Csv.AssertLines(payments,
            "A. Shah,14/12/2026,1,2,30.00");
    }

    [Fact]
    public void With_no_extra_pay_at_all_the_output_is_only_the_header()
    {
        var output = OvertimeCalculator.Calculate(Csv.Shifts("A. Shah,07/12/2026,8"));

        Assert.Equal("name,week,hours,rate,pay\r\n", output);
    }

    [Fact]
    public void With_no_shifts_the_output_is_only_the_header()
    {
        var output = OvertimeCalculator.Calculate("name,date,hours\r\n");

        Assert.Equal("name,week,hours,rate,pay\r\n", output);
    }

    // As a payroll clerk, I want dates read and written as day/month/year whatever the
    // computer's regional settings.
    [Fact]
    public void Dates_are_read_as_day_then_month()
    {
        // 06/12/2026 is Sunday 6 December. Read as 12 June it would be a Friday and earn nothing.
        var payments = Csv.PaymentsFor("A. Shah,06/12/2026,4");

        Csv.AssertLines(payments,
            "A. Shah,30/11/2026,4,2,120.00");
    }

    [Fact]
    public void The_week_is_written_as_day_month_year_with_leading_zeros()
    {
        // Sunday 7 February 2027, in the week of Monday 1 February.
        var payments = Csv.PaymentsFor("A. Shah,07/02/2027,4");

        Csv.AssertLines(payments,
            "A. Shah,01/02/2027,4,2,120.00");
    }

    [Theory]
    [InlineData("en-GB")]
    [InlineData("en-US")] // month before day
    [InlineData("de-DE")] // comma for decimals, full stop in dates
    [InlineData("fr-FR")] // comma for decimals, space for thousands
    [InlineData("ja-JP")] // year first
    public void The_result_is_the_same_under_any_regional_settings(string cultureName)
    {
        var shifts = Csv.Shifts(
        [
            .. Csv.FromMonday("A. Shah", "30/11/2026", "7.5", "7.5", "7.5", "7.5", "8.25"),
            "A. Shah,06/12/2026,40.5",
        ]);
        var before = (CultureInfo.CurrentCulture, CultureInfo.CurrentUICulture);
        try
        {
            CultureInfo.CurrentCulture = CultureInfo.CurrentUICulture = new CultureInfo(cultureName);

            var output = OvertimeCalculator.Calculate(shifts);

            Assert.Equal(
                "name,week,hours,rate,pay\r\n" +
                "A. Shah,30/11/2026,0.75,1.5,16.88\r\n" +
                "A. Shah,30/11/2026,40.5,2,1215.00\r\n",
                output);
        }
        finally
        {
            (CultureInfo.CurrentCulture, CultureInfo.CurrentUICulture) = before;
        }
    }
}
