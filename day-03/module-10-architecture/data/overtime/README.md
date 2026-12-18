# Overtime

Fenwick Provisions runs this every Friday by double-clicking it. It is **VBScript**, the language Windows Script Host has run since the late 1990s: `shifts.csv` in, `overtime.csv` out.

```bat
cscript //nologo overtime.vbs
```

Run it on Windows with VBScript enabled. To try a different shifts file or keep a separate copy of the result, supply the input path and output path in that order.

On a Mac, `cscript` is not available. From the module folder, this reads the same rules and prints the same kind of CSV. It is not a Windows Script Host run:

```bash
uv run python data/overtime_mac.py
```
