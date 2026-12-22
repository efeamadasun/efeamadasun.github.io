---
number: 4
title: "The fence in the codebase"
date: 2026-09-22
idea: I007
draft: true
---

```ts
export async function syncPayee(payee: Payee): Promise<Receipt> {
  const response = await supplier.send({
    id: payee.id,
    account: payee.account,
    currency: payee.currency ?? 'EUR',
  });

  // do not remove
  await wait(200);

  if (!response.ok) {
    throw new SyncError(`Supplier refused ${payee.id}`);
  }
  return response.receipt;
}
```

Everyone who finds that `wait` has the same two thoughts. That's terrible. I could fix that.

G. K. Chesterton had a rule about fences.[^1] If you come across one and can't see the use of it, that's exactly why you shouldn't be the one to take it down. Go away and find out what it was for. Then we can talk.

It's usually quoted as advice about caution. I think it's about manners. Someone stood here before you, with less time and a worse day, and this is what they left.

So you go and look. You read the history, you find the ticket, you ask whoever has been here longest. Sometimes the answer is a supplier that chokes on two calls in the same breath, and those 200 milliseconds were holding up the roof.

And sometimes the supplier closed years ago.

That's the half we forget. The rule never said to keep the fence. It asked for the reason, and <mark>a reason can expire.</mark>

Leaving it because you're scared is no wiser than removing it because you're sure. Either way, nobody went to look.

If you keep it, fix the comment. *Do not remove* is an order. The next person needs the story.

[^1]: G. K. Chesterton, *The Thing* (1929), in the essay "The Drift from Domesticity".
