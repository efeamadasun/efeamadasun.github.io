---
number: 0
title: "The temporary fix"
date: 2025-11-18
draft: true
---

Nobody schedules the removal of a temporary fix.

We schedule the launch. We schedule the migration. The workaround gets a comment that says *remove later*, and everyone in the room nods, because everyone intends to.

```python
def close_month(entries, today):
    # TODO: remove later (2019-03-04)
    entries = [e for e in entries if e.id != 48213]

    total = sum(e.amount for e in entries)
    return Ledger(total=total, closed_on=today)
```

Later isn't a date, though. It's where we put decisions we'd rather not make.

So the fix stays. A month on, something else leans against it. A year on, a new engineer finds it, asks why it's there, and gets a shrug. By then it has customers.

The strange part is how it got there. The permanent design went through review. People argued about its names, its edges, what happens at midnight on the last day of the year. The temporary fix skipped all of that, for the perfectly reasonable reason that it was temporary.

Which means <mark>the oldest code in the building can also be the least examined.</mark>

You could ban temporary fixes, but you'd regret it by Friday. Sometimes there's a fire, and a bucket is the right tool.

Just write a date on the bucket.

Or review it as though it's staying, because it probably is.
