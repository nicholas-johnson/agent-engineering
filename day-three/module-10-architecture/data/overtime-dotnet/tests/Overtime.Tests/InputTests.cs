namespace Overtime.Tests;

// How the shifts file is read: "In and out" in ../../../overtime/BEHAVIOUR.md.
public class InputTests
{
    private const string Expected = "name,week,hours,rate,pay\r\nA. Shah,07/12/2026,4,2,120.00\r\n";

    [Fact]
    public void The_first_line_is_skipped_whatever_it_says()
    {
        var output = OvertimeCalculator.Calculate(
            "Employee,Day worked,Time\r\n" +
            "A. Shah,13/12/2026,4\r\n");

        Assert.Equal(Expected, output);
    }

    [Fact]
    public void The_first_line_is_skipped_even_if_it_is_a_shift()
    {
        var output = OvertimeCalculator.Calculate(
            "B. Okonkwo,13/12/2026,9\r\n" +
            "A. Shah,13/12/2026,4\r\n");

        Assert.Equal(Expected, output);
    }

    [Fact]
    public void Blank_lines_are_skipped()
    {
        var output = OvertimeCalculator.Calculate(
            "name,date,hours\r\n" +
            "\r\n" +
            "A. Shah,13/12/2026,4\r\n" +
            "   \r\n" +
            "\r\n");

        Assert.Equal(Expected, output);
    }

    [Fact]
    public void Columns_after_the_third_are_ignored()
    {
        var output = OvertimeCalculator.Calculate(
            "name,date,hours,site,note\r\n" +
            "A. Shah,13/12/2026,4,Leeds,covering for B\r\n");

        Assert.Equal(Expected, output);
    }

    [Fact]
    public void Spaces_around_a_line_are_ignored()
    {
        var output = OvertimeCalculator.Calculate(
            "name,date,hours\r\n" +
            "  A. Shah,13/12/2026,4  \r\n");

        Assert.Equal(Expected, output);
    }

    [Fact]
    public void A_last_line_with_no_line_ending_still_counts()
    {
        var output = OvertimeCalculator.Calculate(
            "name,date,hours\r\n" +
            "A. Shah,13/12/2026,4");

        Assert.Equal(Expected, output);
    }

    // Windows Script Host reads Windows line endings. Files saved on a Mac or by a
    // spreadsheet export often end lines with a line feed alone, and the port should take both.
    [Fact]
    public void Lines_ending_with_a_line_feed_alone_are_read_and_the_output_still_uses_both()
    {
        var output = OvertimeCalculator.Calculate(
            "name,date,hours\n" +
            "A. Shah,13/12/2026,4\n");

        Assert.Equal(Expected, output);
    }
}
