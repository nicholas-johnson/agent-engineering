namespace Overtime;

public static class Cli
{
    // args[0] is the shifts file (default "shifts.csv"), args[1] the output file
    // (default "overtime.csv"). Relative paths are read from the current directory.
    // Returns the process exit code.
    public static int Run(string[] args)
    {
        var inputPath = args.Length > 0 ? args[0] : "shifts.csv";
        var outputPath = args.Length > 1 ? args[1] : "overtime.csv";

        try
        {
            var overtime = OvertimeCalculator.Calculate(File.ReadAllText(inputPath));
            File.WriteAllText(outputPath, overtime);
            return 0;
        }
        catch (Exception problem) when (problem is FormatException or IOException or UnauthorizedAccessException)
        {
            Console.Error.WriteLine(problem.Message);
            return 1;
        }
    }
}
