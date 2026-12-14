namespace Overtime.Tests;

// The typed payments behind the CSV, which the staff API returns as JSON.
public class PaymentsTests
{
    [Fact]
    public void Payments_carry_the_same_values_as_the_csv_lines()
    {
        var payments = OvertimeCalculator.CalculatePayments(Csv.Shifts(
        [
            .. Csv.FromMonday("A. Shah", "07/12/2026", "8", "8", "8", "8", "7.5"),
            "A. Shah,13/12/2026,4",
            "B. Okonkwo,25/12/2026,6",
            "a. shah,07/12/2026,8",
        ]));

        Assert.Equal(3, payments.Count);
        Assert.Equal(new Payment("A. Shah", new DateOnly(2026, 12, 7), 2m, 1.5m, 45m), payments[0]);
        Assert.Equal(new Payment("A. Shah", new DateOnly(2026, 12, 7), 4m, 2m, 120m), payments[1]);
        Assert.Equal(new Payment("B. Okonkwo", new DateOnly(2026, 12, 21), 6m, 2m, 180m), payments[2]);
    }

    [Fact]
    public void Pay_is_already_rounded_to_the_penny()
    {
        var payments = OvertimeCalculator.CalculatePayments(Csv.Shifts(
            Csv.FromMonday("A. Shah", "07/12/2026", "7.5", "7.5", "7.5", "7.5", "7.75")));

        var payment = Assert.Single(payments);
        Assert.Equal(0.25m, payment.Hours);
        Assert.Equal(5.62m, payment.Pay);
    }

    [Fact]
    public void With_no_extra_pay_there_are_no_payments()
    {
        Assert.Empty(OvertimeCalculator.CalculatePayments(Csv.Shifts("A. Shah,07/12/2026,8")));
    }
}
