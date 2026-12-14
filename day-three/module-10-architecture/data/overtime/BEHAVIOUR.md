# Overtime: behaviour

What `overtime.vbs` does, written from the code. It reads a file of shifts and writes a file of the extra pay each person is owed for each week.

## In and out

**Input**: `shifts.csv`, or the path given as the first argument.

```csv
name,date,hours
A. Shah,07/12/2026,8
```

- The first line is a header and is always skipped, whatever it says.
- Each row is a name, a date as `dd/mm/yyyy` and the hours worked on that date.
- Blank lines are skipped. Columns after the third are ignored.

**Output**: `overtime.csv`, or the path given as the second argument. An existing file is overwritten.

```csv
name,week,hours,rate,pay
A. Shah,07/12/2026,2,1.5,45.00
```

- One line for each amount of extra pay. A person can have two lines for the same week: one at time and a half and one at double time.
- `week` is the Monday of the week, as `dd/mm/yyyy`.
- `pay` always has two decimal places.
- Lines end with a carriage return and line feed.
- People and weeks with no extra pay do not appear. With no extra pay at all, the file holds only the header.

## Rules

1. **Quarter hours.** Each shift's hours are rounded to the nearest quarter hour before anything else. An exact half rounds away from zero, so 7.125 becomes 7.25.
2. **Weeks.** A week runs from Monday to Sunday. Each shift belongs to the week its date falls in.
3. **People.** Shifts are grouped by name, exactly as written. `A. Shah` and `a. shah` are two people.
4. **Double-time days.** A shift counts as double time if its date is:
   - a Sunday
   - 25 or 26 December 2026
   - 1 January 2027

   Every other shift counts as ordinary hours.
5. **Time and a half.** If a person's ordinary hours in a week come to more than 37.5, the hours above 37.5 are paid at a rate of 1.5.
6. **Double time.** All of a person's double-time hours in a week are paid at a rate of 2.
7. **The two do not mix.** Double-time hours do not count towards the 37.5. Someone with 35 ordinary hours and 8 hours on Sunday gets a double-time line and no time-and-a-half line.
8. **Pay.** Pay is hours × rate × 15. The base hourly rate of 15 is fixed in the code and is the same for everyone.
9. **Pennies.** Pay is rounded to two decimal places with VBScript's `Round`, which rounds an exact half to the even digit. 0.25 hours at 1.5 is 5.625, which becomes 5.62.
10. **Order.** Output is sorted by name, then by week, oldest first. Within a week, the time-and-a-half line comes before the double-time line. Names sort by character code, so every capital letter comes before every lower-case letter: `B. Okonkwo` comes before `a. shah`.

## Worked example

The `shifts.csv` in this folder:

| Name       | Date       | Day      | Hours | Counts as   |
| ---------- | ---------- | -------- | ----- | ----------- |
| A. Shah    | 07/12/2026 | Monday   | 8     | Ordinary    |
| A. Shah    | 08/12/2026 | Tuesday  | 8     | Ordinary    |
| A. Shah    | 09/12/2026 | Wednesday | 8    | Ordinary    |
| A. Shah    | 10/12/2026 | Thursday | 8     | Ordinary    |
| A. Shah    | 11/12/2026 | Friday   | 7.5   | Ordinary    |
| A. Shah    | 13/12/2026 | Sunday   | 4     | Double time |
| B. Okonkwo | 25/12/2026 | Friday   | 6     | Double time |
| a. shah    | 07/12/2026 | Monday   | 8     | Ordinary    |

A. Shah has 39.5 ordinary hours in the week of 7 December, which is 2 over 37.5, plus 4 hours on the Sunday. B. Okonkwo worked 6 hours on Christmas Day, in the week of 21 December. `a. shah` is treated as a third person with 8 ordinary hours, so gets nothing.

Expected output, worked out by hand from the rules above (the script has not been run to produce it):

```csv
name,week,hours,rate,pay
A. Shah,07/12/2026,2,1.5,45.00
A. Shah,07/12/2026,4,2,120.00
B. Okonkwo,21/12/2026,6,2,180.00
```

## User stories

The payroll clerk is whoever runs the script on a Friday. Each story names the rule it comes from.

**Running it**

- As a payroll clerk, I want to double-click the script and get `overtime.csv` next to `shifts.csv`, so that I need no instructions to run it.
- As a payroll clerk, I want to give a different shifts file and a different output file, so that I can rerun an old week without losing this week's result.
- As a payroll clerk, I want the output as a CSV with one line per payment, so that I can open it in a spreadsheet and copy it into payroll.

**Working out the pay**

- As a payroll clerk, I want each shift rounded to the nearest quarter hour, so that pay matches how the company records time. (Rule 1)
- As a payroll clerk, I want shifts totalled per person for each Monday-to-Sunday week, so that overtime is judged against the working week. (Rules 2 and 3)
- As an employee, I want hours beyond 37.5 in a week paid at time and a half, so that I am paid extra for working past my contracted hours. (Rule 5)
- As an employee, I want every hour I work on a Sunday paid at double time, so that I am paid extra for giving up the day. (Rules 4 and 6)
- As an employee, I want every hour I work on Christmas Day, Boxing Day or New Year's Day paid at double time, so that I am paid extra for working the holiday. (Rules 4 and 6)
- As a finance manager, I want double-time hours kept out of the 37.5-hour total, so that no hour is paid a premium twice. (Rule 7)
- As a payroll clerk, I want pay shown to the penny, so that the figures can go straight into payroll. (Rules 8 and 9)

**Reading the result**

- As a payroll clerk, I want the output sorted by name and then by week, so that I can find a person quickly and check them against last week. (Rule 10)
- As a payroll clerk, I want people with no extra pay left out, so that the file holds only what needs paying.
- As a payroll clerk, I want dates read and written as day/month/year whatever the computer's regional settings, so that 07/12 is never taken for 12 July.

## Limits and surprises

Things the code does that a reader might not expect. None of them is handled; each is simply what happens.

- **The holidays are three fixed dates.** Christmas 2027 and every other bank holiday are ordinary days until someone edits `IsDoubleTime`.
- **A holiday on a Sunday is still just double time.** There is no higher rate.
- **One hourly rate for everyone.** The 15 is written into the pay calculation.
- **Names must match exactly.** A difference in capitals or spacing inside a name splits one person into two, and each is measured against 37.5 separately.
- **Hours are rounded per shift, not per week.** Many short shifts can round to a different weekly total than the raw hours would.
- **Pay rounds halves to even.** This differs from the quarter-hour rounding, which rounds halves away from zero. The comment in the code says payroll does not round to even, but the pay line does.
- **Negative hours are accepted.** A row with negative hours reduces that week's total.
- **No checking of the input.** A row with fewer than three columns, a date that is not `dd/mm/yyyy` or hours that are not a number stops the script with an error. A name containing a comma shifts the columns.
- **Hours depend on the Windows regional settings.** Dates are read by hand, but hours go through `CDbl`, which follows the locale. On a machine that uses a comma for decimals, `7.5` may not be read as seven and a half.
- **Duplicate rows are added together.** Two rows for the same person and date both count.
