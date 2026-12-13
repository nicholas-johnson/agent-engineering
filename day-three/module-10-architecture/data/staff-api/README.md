# Staff API

Fenwick's internal staff API, already on .NET 11. `GET /shifts` returns the Friday shift file as JSON. Dates in the file are `dd/MM/yyyy`. Dates in the JSON are `yyyy-MM-dd`.

```bash
dotnet run
```

Then open <http://127.0.0.1:5080/shifts>. Needs the .NET 11 SDK. There is no overtime route yet: adding one is Module 10's second job.
