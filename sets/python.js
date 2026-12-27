add({
 "id": "python",
 "name": "Python",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them, except where the answer says it comes from the documentation.",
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
  },
  {
   "id": "python/stop-when-we-reach-the-last-order",
   "kind": "bad",
   "when": "A sync job",
   "title": "Stop when we reach the last order",
   "why": "Compare the ids.",
   "code": [
    [" ", "for order in orders:"],
    ["+", "    if order.id is last_id:", "x"],
    [" ", "        break"],
    [" ", "    sync(order)"]
   ],
   "head": "It never stops.",
   "told": [
    "<code>is</code> asks if two things are the same object, not if they're equal. Python reuses small numbers, so 5 works.",
    "We tried 1000, and it said False. Use <code>==</code>."
   ],
   "src": [
    "Python docs: Identity comparisons",
    "https://docs.python.org/3/reference/expressions.html#is-not"
   ],
   "short": "Worked only for small numbers"
  },
  {
   "id": "python/round-to-whole-euros",
   "kind": "bad",
   "when": "An invoice",
   "title": "Round to whole euros",
   "why": "The usual rounding.",
   "code": [
    [" ", "def euros(amount):"],
    ["+", "    return round(amount)", "x"]
   ],
   "head": "2.50 becomes 2.",
   "told": [
    "Python rounds halves to the nearest even number. So 2.5 gives 2, and 3.5 gives 4. We ran both.",
    "It's fairer over many numbers, but probably not what accounting expects. Use <code>Decimal</code> with ROUND_HALF_UP."
   ],
   "src": [
    "Python docs: round()",
    "https://docs.python.org/3/library/functions.html#round"
   ],
   "short": "Half a euro went missing"
  },
  {
   "id": "python/use-the-current-time-if-none-is-given",
   "kind": "bad",
   "when": "A log file",
   "title": "Use the current time if none is given",
   "why": "No description was given.",
   "code": [
    ["+", "def log(message, at=datetime.now()):", "x"],
    [" ", "    write(f\"{at} {message}\")"]
   ],
   "head": "Every line has the same time.",
   "told": [
    "The default is worked out once, when the program starts, not on each call.",
    "We called it twice with a pause between, and got the same time. Use <code>at=None</code> and fill it in inside."
   ],
   "src": [
    "Python docs: Default argument values",
    "https://docs.python.org/3/tutorial/controlflow.html#default-argument-values"
   ],
   "short": "Time stood still"
  },
  {
   "id": "python/never-let-one-failure-stop-the-worker",
   "kind": "bad",
   "when": "A background worker",
   "title": "Never let one failure stop the worker",
   "why": "Catch everything and carry on.",
   "code": [
    [" ", "while True:"],
    [" ", "    try:"],
    [" ", "        work()"],
    ["+", "    except:", "x"],
    ["+", "        pass"]
   ],
   "head": "You can't stop it with Ctrl+C.",
   "told": [
    "A bare <code>except</code> also catches the signal to quit. We sent it three times, and it kept going.",
    "It hides every bug as well. Write <code>except Exception as e:</code> and log it."
   ],
   "src": [
    "Python docs: Exception hierarchy",
    "https://docs.python.org/3/library/exceptions.html#exception-hierarchy"
   ],
   "short": "Ignored Ctrl+C"
  },
  {
   "id": "python/create-an-empty-3-by-3-board",
   "kind": "bad",
   "when": "A board game",
   "title": "Create an empty 3 by 3 board",
   "why": "Three rows of three zeros.",
   "code": [
    ["+", "board = [[0] * 3] * 3", "x"],
    [" ", "board[0][0] = 1"]
   ],
   "head": "The mark appears in all three rows.",
   "told": [
    "The outer <code>* 3</code> doesn't make three rows. It lists the same row three times.",
    "We ran it: [[1, 0, 0], [1, 0, 0], [1, 0, 0]]. Use <code>[[0] * 3 for _ in range(3)]</code>."
   ],
   "src": [
    "Python FAQ: Multidimensional lists",
    "https://docs.python.org/3/faq/programming.html#how-do-i-create-a-multidimensional-list"
   ],
   "short": "One row, three times"
  },
  {
   "id": "python/show-ten-results-unless-told-otherwise",
   "kind": "bad",
   "when": "A search API",
   "title": "Show ten results unless told otherwise",
   "why": "No description was given.",
   "code": [
    [" ", "def search(text, limit=None):"],
    ["+", "    limit = limit or 10", "x"],
    [" ", "    return find(text)[:limit]"]
   ],
   "head": "Ask for 0, get 10.",
   "told": [
    "<code>or</code> takes the second value when the first counts as false, and 0 does.",
    "We asked for 0 and got 10. Write <code>if limit is None: limit = 10</code>."
   ],
   "src": [
    "Python docs: Truth value testing",
    "https://docs.python.org/3/library/stdtypes.html#truth-value-testing"
   ],
   "short": "Zero became ten"
  },
  {
   "id": "python/work-out-the-average-without-loading-everything",
   "kind": "bad",
   "when": "A report",
   "title": "Work out the average without loading everything",
   "why": "A generator saves memory.",
   "code": [
    ["+", "rows = (parse(line) for line in file)", "x"],
    [" ", "total = sum(rows)"],
    ["+", "average = total / len(list(rows))", "x2"]
   ],
   "head": "It divides by zero.",
   "told": [
    "A generator can be used once. <code>sum</code> eats it all, and the second time it's empty.",
    "We ran it: the sum was 6, the length was 0. Use a list, or count while you add."
   ],
   "src": [
    "Python docs: Generators",
    "https://docs.python.org/3/tutorial/classes.html#generators"
   ],
   "short": "The second read was empty",
   "near": "You found where it blows up. The cause is the generator two lines above."
  },
  {
   "id": "python/remove-txt-from-the-file-name",
   "kind": "bad",
   "when": "A file converter",
   "title": "Remove .txt from the file name",
   "why": "No description was given.",
   "code": [
    [" ", "def base(name):"],
    ["+", "    return name.strip(\".txt\")", "x"]
   ],
   "head": "\"text.txt\" becomes \"e\".",
   "told": [
    "<code>strip</code> doesn't remove that word. It removes any of those letters, from both ends, until it meets another one.",
    "\"report.txt\" fails too: the last t of report goes as well. Use <code>removesuffix(\".txt\")</code>."
   ],
   "src": [
    "Python docs: str.strip",
    "https://docs.python.org/3/library/stdtypes.html#str.strip"
   ],
   "short": "Ate half the name"
  },
  {
   "id": "python/sort-the-names",
   "kind": "bad",
   "when": "A class register",
   "title": "Sort the names",
   "why": "No description was given.",
   "code": [
    ["+", "names = names.sort()", "x"],
    [" ", "for name in names:"],
    [" ", "    print(name)"]
   ],
   "head": "names is now None.",
   "told": [
    "<code>sort</code> sorts the list where it is and gives nothing back. Then you replace your list with that nothing.",
    "Use <code>names.sort()</code> alone, or <code>names = sorted(names)</code>."
   ],
   "src": [
    "Python docs: Sorting",
    "https://docs.python.org/3/howto/sorting.html"
   ],
   "short": "Sorted the list into nothing"
  },
  {
   "id": "python/swap-width-and-height",
   "kind": "fine",
   "when": "A geometry helper",
   "title": "Swap width and height",
   "why": "No description was given.",
   "code": [
    ["-", "tmp = width"],
    ["-", "width = height"],
    ["-", "height = tmp"],
    ["+", "width, height = height, width"]
   ],
   "head": "No helper needed.",
   "told": [
    "Python works out the whole right side first, then assigns. We ran it."
   ],
   "src": [
    "Python docs: Assignment",
    "https://docs.python.org/3/reference/simple_stmts.html#assignment-statements"
   ],
   "short": "Swapping in one line works"
  },
  {
   "id": "python/check-the-age-with-one-condition",
   "kind": "fine",
   "when": "A ticket shop",
   "title": "Check the age with one condition",
   "why": "No description was given.",
   "code": [
    ["-", "if age >= 18 and age < 65:"],
    ["+", "if 18 <= age < 65:"],
    [" ", "    price = FULL"]
   ],
   "head": "Python reads it like maths.",
   "told": [
    "It means exactly what it looks like. In many other languages it compiles and does something silly, which is why it looks wrong."
   ],
   "src": [
    "Python docs: Comparisons",
    "https://docs.python.org/3/reference/expressions.html#comparisons"
   ],
   "short": "Chained comparisons are real"
  },
  {
   "id": "python/merge-the-defaults-with-the-user-s-settings",
   "kind": "fine",
   "when": "A settings loader",
   "title": "Merge the defaults with the user's settings",
   "why": "The user's choice wins.",
   "code": [
    ["-", "settings = defaults.copy()"],
    ["-", "settings.update(user)"],
    ["+", "settings = {**defaults, **user}"]
   ],
   "head": "Correct, and the order matters.",
   "told": [
    "When both have the same key, the later one wins. We ran it, and the user's value was kept.",
    "Since Python 3.9 you can also write <code>defaults | user</code>."
   ],
   "src": [
    "Python docs: Dictionary displays",
    "https://docs.python.org/3/reference/expressions.html#dictionary-displays"
   ],
   "short": "Later values win"
  },
  {
   "id": "python/don-t-trim-the-number-first",
   "kind": "fine",
   "when": "A command line tool",
   "title": "Don't trim the number first",
   "why": "int() can handle it.",
   "code": [
    [" ", "text = input(\"How many? \")"],
    ["-", "count = int(text.strip())"],
    ["+", "count = int(text)"]
   ],
   "head": "int doesn't mind the spaces.",
   "told": [
    "It ignores spaces and line breaks around the number. We gave it \" 42\" with a line break, and got 42.",
    "Letters still raise an error, as they should."
   ],
   "src": [
    "Python docs: int()",
    "https://docs.python.org/3/library/functions.html#int"
   ],
   "short": "int() trims by itself"
  },
  {
   "id": "python/shorter-check-for-an-empty-queue",
   "kind": "fine",
   "when": "A job queue",
   "title": "Shorter check for an empty queue",
   "why": "No description was given.",
   "code": [
    ["-", "if len(jobs) == 0:"],
    ["+", "if not jobs:"],
    [" ", "    return \"nothing to do\""]
   ],
   "head": "That's the Python way.",
   "told": [
    "An empty list counts as false. The style guide even recommends it.",
    "One difference: it's also true for None. The old line would have crashed there."
   ],
   "src": [
    "PEP 8: Programming recommendations",
    "https://peps.python.org/pep-0008/#programming-recommendations"
   ],
   "short": "Empty lists count as false"
  },
  {
   "id": "python/return-from-inside-the-with-block",
   "kind": "fine",
   "when": "A file reader",
   "title": "Return from inside the with block",
   "why": "No description was given.",
   "code": [
    [" ", "def read(path):"],
    [" ", "    with open(path) as f:"],
    ["-", "        text = f.read()"],
    ["-", "    return text"],
    ["+", "        return f.read()"]
   ],
   "head": "The file still gets closed.",
   "told": [
    "<code>with</code> closes the file on the way out, however you leave: a return, an error, anything. We checked that it was closed."
   ],
   "src": [
    "Python docs: The with statement",
    "https://docs.python.org/3/reference/compound_stmts.html#the-with-statement"
   ],
   "short": "with closes it anyway"
  }
 ]
});
