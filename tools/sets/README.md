# How a question looks

```
== bad | A checkout | Round prices to two decimals
why: Multiply by 100, round, divide by 100.
 function toCents(price) {
+    return Math.round(price * 100) / 100;«
 }
head: 1.005 becomes 1, not 1.01.
- First paragraph of the explanation. Say what happens, in plain words.
- Second paragraph. We ran it, and this came out. Use this instead.
src: Name of the source | https://example.com
short: Lost a cent
```

- `== bad` breaks something, `== fine` only looks like it does. Then where it is, then the title of the change.
- Every line of code starts with `+`, `-` or a space. An empty line is one space.
- `«` marks the line that breaks it. Only for `bad`.
- `why:` can stay empty.
- In the explanation, write `&lt;` for a `<`. `<code>` works.

**Fresh security holes** (`fresh.txt`) also need a line like this:

```
cve: CVE-2026-12345 | 11 December 2026 | 1.2.3
```

Number, day it was made public, and the version with the fix. New ones go at the top of the file, and the `updated:` line gets today's date. Only add holes that are already fixed, and link the official notice. Show the mistake, not how to attack someone with it.

New question ids are made from the title. Don't change a title after it's out, because answers are counted under the id. After adding some, run `python3 tools/make_sets.py`, then `python3 tools/play_all.py`, then the new `db/questions.sql` on the database.
