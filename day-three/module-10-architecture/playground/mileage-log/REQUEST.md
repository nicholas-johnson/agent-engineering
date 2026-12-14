# Can we trust the van log?

I check the van's mileage before I send it to finance. I don't need a total.
I need to know where the readings don't join up. Sometimes there's a gap
between trips. Sometimes the driver has claimed the same miles twice.

Give me a command I can run on a CSV file. The rows are in journey order for
one van. Each row has a trip reference and the odometer readings at the start
and end, in whole miles. Tell me which trips to investigate and how many
miles are in question. I want to send the report to a file and use the
command in a nightly job. Don't edit the driver's log.
