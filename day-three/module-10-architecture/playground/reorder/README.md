# Reorder

> **Buyer:** “Our morning order comes from an old intranet page. Move it off that server. If you think we're ordering the wrong things, show me before you change the list.”

**Upgrade · 30–45 minutes · Claude Code and a replacement runtime.** Choose a Python script, a .NET console app or a web page. The deliverable is a CSV report with the original columns.

## Start with the morning order

From the module folder, [make a working copy](../README.md#start-with-a-clean-project) of `reorder.asp` and `bins.csv`:

```sh
node playground/start.mjs reorder
cd ~/fenwick-labs/reorder
claude
```

First, act as the buyer. Read `bins.csv` and write down what you would order if every bin below minimum needed topping up. Include quantities.

If you already have Windows and IIS with classic ASP enabled, serve the original files together and save the response. Otherwise trace the code on paper and use the checks below. Label that baseline **inferred**, not observed. You don't need to install IIS.

## Give Claude the job

> The buyer needs this morning order off classic ASP. Read reorder.asp and bins.csv. Trace each bin through the decision to include it, the shortfall calculation and the sort. Separate what you can prove from what you assume. Don't change the files yet.

Compare Claude's prediction with your order. Where they disagree, ask for the exact operation responsible. Name your chosen target in the next prompt.

> Record today's behaviour and the evidence for it in BEHAVIOUR.md. Write tests for that report first. Build the replacement in Python, keeping the CSV header, rows, order and shortfalls. Leave any change in buying policy for a separate commit.

## Check it yourself

Run the replacement. Keep its report, then try [a second store](checks/second-store.csv) as `bins.csv` in the working copy. Predict the list both ways before running it. Show the buyer which orders would change if they switched to your rule.

<details>
<summary>Hint and independent checks — after predicting both reports</summary>

Look at the types returned by `Split`. Comparing two strings and subtracting them are different operations. The sort uses `vbTextCompare`.

These are **desk checks**, not captured IIS responses. In legacy order, expect the header `bin,item,shortfall`, then `A1,Plain flour,8` and `b1,Sugar,4`. A numeric comparison would also order seven units of Salt. Yeast is exactly at its minimum.

For the second store, expect Rice (7) then Tea (−9) under the old rule. With numeric comparisons expect Rice (7) then Coffee (4).
</details>

## Try this

1. Test a store where every bin is exactly at its minimum.
2. Give two qualifying bins codes that differ only by case. Agree how ties should work.
3. Implement the buyer's decision separately from the port.
4. Produce a list of orders added, removed or changed by that decision.
5. Decide what to do about a missing quantity, then test it.

## Questions

For discussion. There are no right answers.

- If buyers have a workaround, could a software fix cause a double order?
- Who should authorise the first change to the list?
- What evidence would you ask for before shipping without access to IIS?

## Further reading

**Michael C. Feathers (2004). *Working Effectively with Legacy Code*. Prentice Hall.** [Chapter 13](https://www.oreilly.com/library/view/working-effectively-with/0131177052/ch13.html) covers writing tests for an existing system.

**Microsoft. *Classic ASP Applications on IIS*.** Active Server Pages arrived with IIS 3.0. Classic ASP is the predecessor of ASP.NET, and it is still a separate runtime. <https://learn.microsoft.com/en-us/iis/application-frameworks/running-classic-asp-applications-on-iis-7-and-iis-8/classic-asp-applications-on-iis-overview>
