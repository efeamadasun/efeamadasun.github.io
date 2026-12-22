---
number: 3
title: "The buyer never logs in"
date: 2026-05-12
idea: I008
draft: true
---

There are two products inside every piece of enterprise software.

The first one is bought. It lives in a demo, with clean data and a fast connection, and it answers questions in the order they appear on a spreadsheet. The person who signs for it is careful, busy and sincere. They may never log in again.

The second one is used. It lives on a Tuesday afternoon, in the ninth open tab, in front of someone who didn't choose it and can't leave. They have forty of these to get through before five. Nobody asked them what they thought.

```sql
-- The demo
SELECT name, status FROM requests LIMIT 5;

-- Tuesday
SELECT r.name, r.status, count(n.id) AS notes
FROM requests r
LEFT JOIN notes n ON n.request_id = r.id
WHERE r.due_at < now()
GROUP BY r.id
ORDER BY r.due_at;
```

> The first product gets the roadmap, because the first product has a meeting.

It's easy to feel superior about this. But the buyer isn't foolish. They're guessing on behalf of people they'll mostly never meet.

So are we.

What helps is remembering who's missing from the room, and saying so out loud. What does this look like on the fortieth one? What happens when they get it wrong at ten to five?

The deal is won in the demo. The renewal is decided on Tuesday.
