# Run from the module folder: uv run python data/overtime_mac.py
# A Mac reading of overtime/overtime.vbs. It is not cscript.
# The payroll rules below follow that script. Windows date and currency
# quirks still belong to a real Windows run.

import sys
from datetime import date, timedelta
from decimal import Decimal, ROUND_HALF_EVEN
from pathlib import Path

ROOT = Path(__file__).parent / "overtime"
EPOCH = date(1899, 12, 30)


def serial(day):
    return (day - EPOCH).days


def from_serial(number):
    return EPOCH + timedelta(days=number)


def round_quarter(hours):
    scaled = hours * 4
    sign = -1 if scaled < 0 else 1
    scaled = abs(scaled)
    whole = int(scaled)
    if scaled - whole >= Decimal("0.5"):
        whole += 1
    return sign * Decimal(whole) / 4


def round_pay(amount):
    return amount.quantize(Decimal("0.01"), rounding=ROUND_HALF_EVEN)


def plain(number):
    text = format(number, "f")
    if "." in text:
        text = text.rstrip("0").rstrip(".")
    return text


def monday_of(day):
    return day - timedelta(days=day.weekday())


def is_double_time(day):
    return (
        day.weekday() == 6
        or (day.year == 2026 and day.month == 12 and day.day in (25, 26))
        or (day.year == 2027 and day.month == 1 and day.day == 1)
    )


def read_shifts(path):
    shifts = []
    lines = Path(path).read_text(encoding="utf-8").splitlines()
    for line in lines[1:]:
        line = line.strip()
        if not line:
            continue
        name, written, hours = line.split(",")
        day_text, month_text, year_text = written.split("/")
        shifts.append(
            (
                name,
                date(int(year_text), int(month_text), int(day_text)),
                Decimal(hours),
            )
        )
    return shifts


def calculate(shifts):
    people = {}
    for name, day, hours in shifts:
        weeks = people.setdefault(name, {})
        ordinary, double = weeks.get(serial(monday_of(day)), (Decimal(0), Decimal(0)))
        hours = round_quarter(hours)
        if is_double_time(day):
            double += hours
        else:
            ordinary += hours
        weeks[serial(monday_of(day))] = (ordinary, double)

    rows = ["name,week,hours,rate,pay"]
    for name in sorted(people):
        for week_serial in sorted(people[name], key=int):
            ordinary, double = people[name][week_serial]
            overtime = ordinary - Decimal("37.5")
            week = from_serial(int(week_serial)).strftime("%d/%m/%Y")
            if overtime > 0:
                rows.append(line(name, week, overtime, Decimal("1.5")))
            if double > 0:
                rows.append(line(name, week, double, Decimal(2)))
    return "\r\n".join(rows) + "\r\n"


def line(name, week, hours, rate):
    pay = round_pay(hours * rate * 15)
    return f"{name},{week},{plain(hours)},{plain(rate)},{pay:.2f}"


def main():
    source = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "shifts.csv"
    text = calculate(read_shifts(source))
    if len(sys.argv) > 2:
        Path(sys.argv[2]).write_bytes(text.encode("utf-8"))
    else:
        sys.stdout.buffer.write(text.encode("utf-8"))


if __name__ == "__main__":
    main()
