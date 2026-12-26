add({
 "id": "python",
 "name": "Python",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them.",
 "rounds": [
  {
   "id": "python/start-with-an-empty-cart-if-none-is-given",
   "kind": "bad",
   "when": "A shopping cart",
   "title": "Start with an empty cart if none is given",
   "why": "Saves the caller from passing one.",
   "code": [
    ["+", "def add(item, cart=[]):", "x"],
    [" ", "    cart.append(item)"],
    [" ", "    return cart"]
   ],
   "head": "Every customer shares one cart.",
   "told": [
    "The empty list is created once, when Python reads the function, not each time you call it.",
    "We added \"a\" for one customer and \"b\" for the next. The second one got both. Use <code>cart=None</code> and create the list inside."
   ],
   "src": [
    "Python docs: Default argument values",
    "https://docs.python.org/3/tutorial/controlflow.html#default-argument-values"
   ],
   "short": "Customers shared a cart"
  },
  {
   "id": "python/add-an-else-to-the-for-loop",
   "kind": "fine",
   "when": "A login check",
   "title": "Add an else to the for loop",
   "why": "If we go through everyone without finding the user, return an error.",
   "code": [
    [" ", "for user in users:"],
    [" ", "    if user.name == name:"],
    [" ", "        break"],
    ["+", "else:"],
    ["+", "    return \"not found\""],
    [" ", "return user"]
   ],
   "head": "That's real Python, and it's right.",
   "told": [
    "An <code>else</code> on a loop runs only if the loop never hit <code>break</code>. Exactly what's needed here.",
    "Many people who write Python every day have never seen it, so a comment would be kind."
   ],
   "src": [
    "Python docs: else clauses on loops",
    "https://docs.python.org/3/tutorial/controlflow.html#else-clauses-on-loops"
   ],
   "short": "for...else is real"
  },
  {
   "id": "python/remove-users-who-are-inactive",
   "kind": "bad",
   "when": "A user database",
   "title": "Remove users who are inactive",
   "why": "Go through the list and remove the old ones.",
   "code": [
    ["+", "for user in users:", "x2"],
    ["+", "    if user.inactive:"],
    ["+", "        users.remove(user)", "x"]
   ],
   "head": "It misses some of them.",
   "told": [
    "Removing one moves the rest up, and the loop then steps over the next user.",
    "We had two old users in a row, and one survived. It works fine when they're not next to each other, so your test passes. Build a new list instead."
   ],
   "src": [
    "Python docs: for statements",
    "https://docs.python.org/3/tutorial/controlflow.html#for-statements"
   ],
   "short": "Skipped every second one",
   "near": "Yes. Changing a list while walking through it is the problem."
  },
  {
   "id": "python/return-one-page-of-results",
   "kind": "fine",
   "when": "A search page",
   "title": "Return one page of results",
   "why": "No need to check if there are enough rows.",
   "code": [
    [" ", "def page(rows, start, size=20):"],
    ["-", "    if start >= len(rows):"],
    ["-", "        return []"],
    ["-", "    end = min(start + size, len(rows))"],
    ["-", "    return rows[start:end]"],
    ["+", "    return rows[start:start + size]"]
   ],
   "head": "No crash. Slices are forgiving.",
   "told": [
    "<code>rows[40]</code> on a short list is an error, but <code>rows[40:60]</code> is just an empty list. We tried both ends.",
    "The old code did the same work by hand. One warning: a negative start still counts from the end."
   ],
   "src": [
    "Python docs: Lists and slices",
    "https://docs.python.org/3/tutorial/introduction.html#lists"
   ],
   "short": "Slices never go out of range"
  },
  {
   "id": "python/create-the-buttons-in-a-loop",
   "kind": "bad",
   "when": "A toolbar",
   "title": "Create the buttons in a loop",
   "why": "Each button opens its own page.",
   "code": [
    [" ", "buttons = []"],
    [" ", "for page in [\"home\", \"news\", \"help\"]:"],
    ["+", "    buttons.append(lambda: open_page(page))", "x"]
   ],
   "head": "Every button opens \"help\".",
   "told": [
    "The small function doesn't remember the value, it remembers the variable. By the time someone clicks, the loop is over and <code>page</code> is the last one.",
    "We made three, and all three gave the last value. Use <code>lambda page=page: ...</code>."
   ],
   "src": [
    "Python FAQ: Lambdas in a loop",
    "https://docs.python.org/3/faq/programming.html#why-do-lambdas-defined-in-a-loop-with-different-values-all-return-the-same-result"
   ],
   "short": "All buttons did the same thing"
  }
 ]
});
