# Reorder

The warehouse morning order, as **classic ASP**. Not ASP.NET. VBScript, `Server.CreateObject`, `Response.Write`, the way IIS has done it since the 1990s. ASP.NET, which people now mean by "ASP", is a different product from 2002.

`reorder.asp` reads `bins.csv` and writes the bins that have fallen under their minimum. It has to be served by IIS, with the CSV beside the page. It does not run on macOS.

**Needs:** Windows and IIS, with classic ASP enabled, if you want this page to run as it stands.

Pick the replacement before you open a chat, and name it. One of these, and none of them is ASP:

- a Python script that prints the same text
- a small web page
- a .NET console

The rows have to be a decision, not an accident of `Split`.

Copy it out before an agent edits it:

```bash
cp -R playground/reorder ~/reorder && cd ~/reorder && git init -q && git add . && git commit -qm "The morning order"
```

Put that folder where IIS can serve it, and open `reorder.asp`.

## What it shows

`Split` returns strings. In VBScript, `"3" < "10"` is a string comparison, so it is false: `"3"` sorts after `"1"`. Salt has 3 on hand and a minimum of 10, and the page does not list it. Yeast is exactly 8 and 8, so it is absent for an ordinary reason. Sugar is `"0" < "4"`, which is true even as text, so it is listed. The sort uses `vbTextCompare`, so `B1` and `b1` are the same code to the sort. Subtraction (`minimum - onHand`) does coerce to numbers, which is why a row that gets through shows a numeric shortfall.

## Example

What the comparisons in `reorder.asp` do to `bins.csv`. This page was not served from IIS here.

```text
bin,item,shortfall
A1,Plain flour,8
b1,Sugar,4
```

Salt is the missing row. 3 is under 10, and the page does not say so.

## Things to notice

- The test that would catch Salt is a numeric one. The page is not doing a numeric one.
- Yeast's absence and Salt's absence look the same in the output. They are not the same rule.
- `vbTextCompare` is a second quirk, quiet on this file because Salt never reaches the sort.

## Try this

1. Write `BEHAVIOUR.md` that states the string comparison in one sentence, with Salt as the example, before you change the page.
2. Decide, in that document, whether Salt is a bin to order. That is the behaviour you will keep or deliberately drop.
3. Build the replacement you named. If Salt is now an order, the commit message has to say you changed the rule.
4. Build a second one from the list and diff the two lines above against what you get.
5. Add a bin whose code is `b1` with different case and a quantity of 1 against a minimum of 2. Read the sort before you trust it.
6. Turn the plain text into the HTML table the warehouse actually had, without changing who is on it.

## Questions

For discussion. There are no right answers.

- Salt has been missing from this list for as long as the page has existed. If buyers have a workaround, is printing Salt a fix or a new order they did not budget for?
- Who is allowed to decide that: the person who upgrades the page, or the person who buys the salt?
- `minimum - onHand` is numeric and `onHand < minimum` is not. How does a page end up with both, and which one will an agent "correct" first?

## Further reading

**Michael C. Feathers (2004). *Working Effectively with Legacy Code*. Prentice Hall.** Chapter 13. Salt is the characterization: the page's behaviour includes not ordering it. [The chapter.](https://www.oreilly.com/library/view/working-effectively-with/0131177052/ch13.html)

**Microsoft. *Classic ASP Applications on IIS*.** Active Server Pages arrived with IIS 3.0. Classic ASP is the predecessor of ASP.NET, and it is still a separate runtime. <https://learn.microsoft.com/en-us/iis/application-frameworks/running-classic-asp-applications-on-iis-7-and-iis-8/classic-asp-applications-on-iis-overview>
