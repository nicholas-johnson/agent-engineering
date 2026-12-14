namespace Overtime.Tests;

// User stories under "Running it" in ../../../overtime/BEHAVIOUR.md.
// These tests change the current directory, so they do not run alongside each other.
[Collection(nameof(ChangesCurrentDirectory))]
public sealed class RunningTests : IDisposable
{
    private const string SampleShifts =
        "name,date,hours\r\n" +
        "A. Shah,07/12/2026,8\r\n" +
        "A. Shah,08/12/2026,8\r\n" +
        "A. Shah,09/12/2026,8\r\n" +
        "A. Shah,10/12/2026,8\r\n" +
        "A. Shah,11/12/2026,7.5\r\n" +
        "A. Shah,13/12/2026,4\r\n" +
        "B. Okonkwo,25/12/2026,6\r\n" +
        "a. shah,07/12/2026,8\r\n";

    private const string SampleOvertime =
        "name,week,hours,rate,pay\r\n" +
        "A. Shah,07/12/2026,2,1.5,45.00\r\n" +
        "A. Shah,07/12/2026,4,2,120.00\r\n" +
        "B. Okonkwo,21/12/2026,6,2,180.00\r\n";

    private readonly string _startDirectory = Directory.GetCurrentDirectory();
    private readonly string _folder = Directory.CreateTempSubdirectory("overtime-tests-").FullName;

    public void Dispose()
    {
        Directory.SetCurrentDirectory(_startDirectory);
        Directory.Delete(_folder, recursive: true);
    }

    private string InFolder(string fileName) => Path.Combine(_folder, fileName);

    // As a payroll clerk, I want to double-click the script and get overtime.csv next to shifts.csv.
    [Fact]
    public void With_no_arguments_it_reads_shifts_csv_and_writes_overtime_csv_beside_it()
    {
        File.WriteAllText(InFolder("shifts.csv"), SampleShifts);
        Directory.SetCurrentDirectory(_folder);

        var exitCode = Cli.Run([]);

        Assert.Equal(0, exitCode);
        Assert.Equal(SampleOvertime, File.ReadAllText(InFolder("overtime.csv")));
    }

    // As a payroll clerk, I want to give a different shifts file and a different output file.
    [Fact]
    public void With_two_arguments_it_reads_the_first_path_and_writes_the_second()
    {
        File.WriteAllText(InFolder("last-week.csv"), SampleShifts);

        var exitCode = Cli.Run([InFolder("last-week.csv"), InFolder("last-week-overtime.csv")]);

        Assert.Equal(0, exitCode);
        Assert.Equal(SampleOvertime, File.ReadAllText(InFolder("last-week-overtime.csv")));
    }

    [Fact]
    public void With_two_arguments_it_leaves_this_weeks_result_alone()
    {
        File.WriteAllText(InFolder("shifts.csv"), SampleShifts);
        File.WriteAllText(InFolder("overtime.csv"), "this week's result");
        File.WriteAllText(InFolder("last-week.csv"), SampleShifts);
        Directory.SetCurrentDirectory(_folder);

        Cli.Run([InFolder("last-week.csv"), InFolder("last-week-overtime.csv")]);

        Assert.Equal("this week's result", File.ReadAllText(InFolder("overtime.csv")));
    }

    [Fact]
    public void With_one_argument_it_reads_that_path_and_writes_overtime_csv()
    {
        File.WriteAllText(InFolder("last-week.csv"), SampleShifts);
        Directory.SetCurrentDirectory(_folder);

        Cli.Run([InFolder("last-week.csv")]);

        Assert.Equal(SampleOvertime, File.ReadAllText(InFolder("overtime.csv")));
    }

    [Fact]
    public void It_replaces_an_output_file_that_is_already_there()
    {
        File.WriteAllText(InFolder("shifts.csv"), SampleShifts);
        File.WriteAllText(InFolder("overtime.csv"), new string('x', 5000));

        Cli.Run([InFolder("shifts.csv"), InFolder("overtime.csv")]);

        Assert.Equal(SampleOvertime, File.ReadAllText(InFolder("overtime.csv")));
    }

    // As a payroll clerk, I want the output as a CSV with one line per payment.
    [Fact]
    public void The_output_is_a_header_then_one_five_column_line_per_payment()
    {
        var output = OvertimeCalculator.Calculate(SampleShifts);

        var payments = Csv.Payments(output);
        Assert.Equal(3, payments.Length);
        Assert.All(payments, line => Assert.Equal(5, line.Split(',').Length));
    }

    [Fact]
    public void Every_output_line_ends_with_a_carriage_return_and_line_feed()
    {
        var output = OvertimeCalculator.Calculate(SampleShifts);

        Assert.EndsWith("\r\n", output);
        Assert.DoesNotContain("\n", output.Replace("\r\n", ""));
    }
}

[CollectionDefinition(nameof(ChangesCurrentDirectory), DisableParallelization = true)]
public sealed class ChangesCurrentDirectory;
