# Overtime

Fenwick Provisions runs this every Friday by double-clicking it. It is **VBScript**, the language Windows Script Host has run since the late 1990s: `shifts.csv` in, `overtime.csv` out.

```bat
cscript //nologo overtime.vbs
```

That needs Windows. `cscript` ships with it. This machine is macOS, so the script was not run here.

Payroll still depends on the numbers. Module 10's first job is to replace it. The replacement is a choice: a Python script, a .NET console on the current SDK, or a TypeScript program. Same columns, same numbers.
