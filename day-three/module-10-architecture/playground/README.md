# Playground

Small programs to upgrade, one window to change, and three apps that do not exist yet. None of them are required, and there are no right answers.

The three old tools are the module's first job in miniature, on a different program each time: write down what it does, pin that with a test, then upgrade it or replatform it. The dispatch board is a smaller change than a new app: the colour of a button, then one feature. The last three folders are a brief and nothing else. You spec the app, then build it.

Copy a tool out of the course repository before an agent edits it. The commands are in each folder. There is no Python in this playground.

Shelf life is PHP 4.4, from 2005, and current PHP will not start it. Reorder is classic ASP, VBScript under IIS. Night trunks is a jQuery 1.7.2 page from March 2012, and `.live` is gone from current jQuery. The replacement is a choice, and it does not have to be the next version of the same language. Each folder lists three. Versions checked on 13 December 2026: PHP 8.6.0 is the current PHP, and Electron is 45.7.0.

| Folder | What it's about | Needs |
|--------|-----------------|-------|
| [shelf-life](shelf-life/) | A PHP 4.4 use-by list. `each` and `create_function` die on PHP 8 | PHP 5.6 or older, to run it as it stands |
| [reorder](reorder/) | A classic ASP reorder page. `"3" < "10"` is false | Windows and IIS, with classic ASP enabled |
| [late-runs](late-runs/) | A jQuery 1.7.2 intranet page of late trunks | A browser |
| [dispatch-board](dispatch-board/) | An Electron window with one button. Change its colour, then what it does | Node.js |
| [visitor-book](visitor-book/) | Instructions only. Build a new reception book | Cursor |
| [mileage-log](mileage-log/) | Instructions only. Build a new mileage log | Cursor |
| [bench-list](bench-list/) | Instructions only. Build a new packing list | Cursor |
