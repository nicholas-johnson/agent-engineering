using System.Net;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;

namespace StaffApi.Tests;

// Starts the staff API in memory, pointed at a folder holding the test's own shifts.csv.
public sealed class EndpointTests : IDisposable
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

    private readonly string _folder = Directory.CreateTempSubdirectory("staff-api-tests-").FullName;
    private readonly WebApplicationFactory<Program> _factory;
    private readonly HttpClient _client;

    public EndpointTests()
    {
        WriteShifts(SampleShifts);
        _factory = new WebApplicationFactory<Program>()
            .WithWebHostBuilder(builder => builder.UseContentRoot(_folder));
        _client = _factory.CreateClient();
    }

    public void Dispose()
    {
        _client.Dispose();
        _factory.Dispose();
        Directory.Delete(_folder, recursive: true);
    }

    private void WriteShifts(string text) => File.WriteAllText(Path.Combine(_folder, "shifts.csv"), text);

    private async Task<string> GetJson(string path)
    {
        var response = await _client.GetAsync(path);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Equal("application/json", response.Content.Headers.ContentType?.MediaType);
        return await response.Content.ReadAsStringAsync();
    }

    [Fact]
    public async Task Shifts_returns_every_row_with_the_date_as_year_month_day()
    {
        WriteShifts(
            "name,date,hours\r\n" +
            "A. Shah,07/12/2026,8\r\n" +
            "\r\n" +
            "B. Okonkwo,25/12/2026,7.5\r\n");

        var json = await GetJson("/shifts");

        Assert.Equal(
            """[{"name":"A. Shah","date":"2026-12-07","hours":8},{"name":"B. Okonkwo","date":"2026-12-25","hours":7.5}]""",
            json);
    }

    [Fact]
    public async Task Overtime_returns_one_object_per_payment()
    {
        var json = await GetJson("/overtime");

        Assert.Equal(
            "[" +
            """{"name":"A. Shah","week":"2026-12-07","hours":2,"rate":1.5,"pay":45.00},""" +
            """{"name":"A. Shah","week":"2026-12-07","hours":4,"rate":2,"pay":120.00},""" +
            """{"name":"B. Okonkwo","week":"2026-12-21","hours":6,"rate":2,"pay":180.00}""" +
            "]",
            json);
    }

    [Fact]
    public async Task Overtime_gives_the_week_as_the_Monday_in_year_month_day()
    {
        // Sunday 6 December 2026 is in the week of Monday 30 November.
        WriteShifts("name,date,hours\r\nA. Shah,06/12/2026,4\r\n");

        var json = await GetJson("/overtime");

        Assert.Equal("""[{"name":"A. Shah","week":"2026-11-30","hours":4,"rate":2,"pay":120.00}]""", json);
    }

    [Fact]
    public async Task Overtime_shows_quarter_hours_and_pennies()
    {
        // 37.75 ordinary hours: a quarter hour at time and a half is 5.625, which rounds to 5.62.
        WriteShifts(
            "name,date,hours\r\n" +
            "A. Shah,07/12/2026,7.5\r\n" +
            "A. Shah,08/12/2026,7.5\r\n" +
            "A. Shah,09/12/2026,7.5\r\n" +
            "A. Shah,10/12/2026,7.5\r\n" +
            "A. Shah,11/12/2026,7.75\r\n");

        var json = await GetJson("/overtime");

        Assert.Equal("""[{"name":"A. Shah","week":"2026-12-07","hours":0.25,"rate":1.5,"pay":5.62}]""", json);
    }

    [Fact]
    public async Task Overtime_is_an_empty_list_when_nobody_is_owed_extra()
    {
        WriteShifts("name,date,hours\r\nA. Shah,07/12/2026,8\r\n");

        Assert.Equal("[]", await GetJson("/overtime"));
    }

    [Fact]
    public async Task Overtime_is_an_empty_list_when_there_are_no_shifts()
    {
        WriteShifts("name,date,hours\r\n");

        Assert.Equal("[]", await GetJson("/overtime"));
    }

    [Fact]
    public async Task Both_endpoints_read_the_file_again_on_each_request()
    {
        Assert.NotEqual("[]", await GetJson("/overtime"));

        WriteShifts("name,date,hours\r\nA. Shah,07/12/2026,8\r\n");

        Assert.Equal("[]", await GetJson("/overtime"));
        Assert.Equal("""[{"name":"A. Shah","date":"2026-12-07","hours":8}]""", await GetJson("/shifts"));
    }

    [Fact]
    public async Task An_unknown_path_is_not_found()
    {
        var response = await _client.GetAsync("/payroll");

        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }
}
