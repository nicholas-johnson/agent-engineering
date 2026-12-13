# Mileage log

Build a new app. This folder is the brief and nothing else.

A driver logs the week's trips: the date, where from, where to, and the miles. One window shows the trips and the total miles. It does not plan a route, talk to a fuel card, or know who employs the driver.

**Build it in:** Cursor. **Time:** an afternoon.

## Start in Plan mode

```bash
mkdir ~/mileage-log && cd ~/mileage-log && git init -q
```

Put the request in `REQUEST.md`:

> A driver keeps a mileage log in one window. They add a trip: the date, where from, where to, and the miles. The window lists the trips for the week of a Monday they pick, and shows the total miles. No accounts, no map, no second screen.

Then:

> Read REQUEST.md. Write SPEC.md for one window. Who it is for, what it shows, what it refuses. Split the work into feature files, by name only. Plan only.

Check the spec for a map, a login, and a monthly report. None of those were asked for.

## Then build

Features worth a file each: pick the week, add a trip, list the trips, show the total. The shell first, then one chat per feature.

The test at the end: three trips in one week, one trip on the Monday of the week after, and the total equals the three.

## Watch for

- **A map.** The miles are a number the driver types.
- **The week, defined loosely.** Pin it to a Monday in the spec before anyone writes the total.
- **A feature file that does all four things.** Split it before the chats start, or the parallel work is one person editing the same file twice.

## Try this

1. Reject a trip with the miles left blank, on the same window.
2. Show the total in miles, and again in kilometres, from the same trips. One conversion, written down.
3. Export the week's trips as a CSV with the total on the last line.
4. Two drivers, still with no accounts: a name on the trip, and a way to see one driver's week.
5. Hand `SPEC.md` to someone who has not seen this file. Ask them what the window does not do.

## Questions

For discussion. There are no right answers.

- The driver types the miles. If the number is wrong, is that the app's problem?
- A week that starts on Sunday is normal in some fleets. Who should have to say which week this one uses?
- The export will be what finance pays against. Does that change how carefully you read the spec, or only the CSV?
