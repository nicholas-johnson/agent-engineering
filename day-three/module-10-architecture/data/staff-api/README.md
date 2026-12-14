# Staff API

Fenwick's internal staff API, already on .NET 11. `GET /shifts` returns the Friday shift file as JSON. Dates in the file are `dd/MM/yyyy`. Dates in the JSON are `yyyy-MM-dd`. `GET /overtime` returns the extra pay owed for those shifts, worked out by the rules in `../overtime-dotnet`: one object per payment, with `name`, `week` (the Monday), `hours`, `rate` and `pay`.

```bash
dotnet run
```

Then open <http://127.0.0.1:5080/shifts> or <http://127.0.0.1:5080/overtime>. Needs the .NET 11 SDK.
