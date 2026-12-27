add({
 "id": "csharp",
 "name": "C#",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them, except where the answer says it comes from the documentation.",
 "rounds": [
  {
   "id": "csharp/save-in-the-background",
   "kind": "bad",
   "when": "A desktop app",
   "title": "Save in the background",
   "why": "If saving fails, we catch it and show a message.",
   "code": [
    ["+", "async void Save() {", "x"],
    ["+", "    await file.WriteAsync(data);"],
    ["+", "}"],
    [" ", ""],
    [" ", "void OnClick() {"],
    ["+", "    try { Save(); }", "x2"],
    ["+", "    catch (Exception e) { ShowError(e); }"],
    [" ", "}"]
   ],
   "head": "One failed save closes the whole app.",
   "told": [
    "With <code>async void</code> there's nothing to wait for, so the error never reaches your catch.",
    "We ran it with a full disk. No message, just \"Unhandled exception\" and the program was gone. Return a <code>Task</code> and await it."
   ],
   "src": [
    "Microsoft: Async return types",
    "https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/async-return-types"
   ],
   "short": "A failed save closed the app",
   "near": "Yes: that catch can never work. The reason is the word void above."
  },
  {
   "id": "csharp/greet-the-user-by-name",
   "kind": "fine",
   "when": "A welcome page",
   "title": "Greet the user by name",
   "why": "Name can be null for new users, and that's OK.",
   "code": [
    ["-", "string text = \"Hello \";"],
    ["-", "if (user.Name != null) text += user.Name;"],
    ["+", "string text = \"Hello \" + user.Name;"]
   ],
   "head": "No crash. Null joins as nothing.",
   "told": [
    "In C#, adding null to a string is the same as adding an empty one. We ran it and got \"Hello \".",
    "In Java you'd get \"Hello null\". Sorry, Java."
   ],
   "src": [
    "Microsoft: Addition operators",
    "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/addition-operator"
   ],
   "short": "Null + string is fine"
  },
  {
   "id": "csharp/count-active-users-then-clear-the-list",
   "kind": "bad",
   "when": "A monthly clean-up",
   "title": "Count active users, then clear the list",
   "why": "Pick out the active ones first, so it's safe to clear.",
   "code": [
    ["+", "var active = users.Where(u => u.Active);", "x"],
    [" ", "users.Clear();"],
    ["+", "Log($\"{active.Count()} active users\");", "x2"]
   ],
   "head": "It always says 0.",
   "told": [
    "<code>Where</code> doesn't pick anything yet. It only remembers how to. The picking happens at <code>Count()</code>, and by then the list is empty.",
    "We had two active users, and it reported 0. Add <code>.ToList()</code> to the first line."
   ],
   "src": [
    "Microsoft: Deferred execution",
    "https://learn.microsoft.com/en-us/dotnet/standard/linq/deferred-execution-example"
   ],
   "short": "Counted after clearing",
   "near": "That's where it finally runs. The mistake was made two lines earlier."
  },
  {
   "id": "csharp/close-the-http-client-properly",
   "kind": "bad",
   "when": "A busy web service",
   "title": "Close the HTTP client properly",
   "why": "It's disposable, so we dispose it after each request.",
   "code": [
    [" ", "async Task<string> GetRate() {"],
    ["+", "    using var client = new HttpClient();", "x"],
    [" ", "    return await client.GetStringAsync(url);"],
    [" ", "}"]
   ],
   "head": "Under load, the server runs out of connections.",
   "told": [
    "Each client opens its own connection, and after you close it the system keeps the port busy for a while. Enough requests and there are none left.",
    "It looks like perfect housekeeping. Share one client, or use <code>IHttpClientFactory</code>."
   ],
   "src": [
    "Microsoft: HttpClient guidelines",
    "https://learn.microsoft.com/en-us/dotnet/fundamentals/networking/http/httpclient-guidelines"
   ],
   "short": "Ran out of connections"
  },
  {
   "id": "csharp/log-the-error-and-throw-it-again",
   "kind": "fine",
   "when": "A payment service",
   "title": "Log the error and throw it again",
   "why": "Someone further up needs to handle it.",
   "code": [
    [" ", "try {"],
    [" ", "    Charge(order);"],
    ["-", "} catch (Exception e) {"],
    ["-", "    throw new Exception(\"failed: \" + e.Message);"],
    ["+", "} catch (Exception e) {"],
    ["+", "    Log(e);"],
    ["+", "    throw;"],
    [" ", "}"]
   ],
   "head": "That lonely \"throw\" is right.",
   "told": [
    "On its own, <code>throw</code> sends the same error on with its full history. We checked: the type stays the same.",
    "<code>throw e;</code> looks more complete, but it resets the history, and you lose where it started."
   ],
   "src": [
    "Microsoft: throw",
    "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/exception-handling-statements"
   ],
   "short": "A bare throw is right"
  },
  {
   "id": "csharp/show-the-progress-in-percent",
   "kind": "bad",
   "when": "A download window",
   "title": "Show the progress in percent",
   "why": "No description was given.",
   "code": [
    [" ", "int done, total;"],
    ["+", "double percent = done / total * 100;", "x"]
   ],
   "head": "0%, 0%, 0%, done.",
   "told": [
    "Both numbers are ints, so 1 / 4 is 0, and 0 times 100 is still 0. Putting it in a double comes too late.",
    "We ran it with 1 of 4. Write <code>100.0 * done / total</code>."
   ],
   "src": [
    "Microsoft: Integer division",
    "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/arithmetic-operators"
   ],
   "short": "Stuck at zero percent"
  },
  {
   "id": "csharp/load-the-data-when-the-button-is-clicked",
   "kind": "bad",
   "when": "A desktop app",
   "title": "Load the data when the button is clicked",
   "why": "LoadAsync returns a task, so I take its result.",
   "code": [
    [" ", "void OnClick(object sender, EventArgs e) {"],
    ["+", "    var data = LoadAsync().Result;", "x"],
    [" ", "    Show(data);"],
    [" ", "}"]
   ],
   "head": "The window freezes for good.",
   "told": [
    "<code>.Result</code> blocks the window while it waits. LoadAsync wants to finish on that same window thread, so each waits for the other.",
    "Make the handler <code>async void</code> and <code>await</code> it. For click handlers, that's the one right use of async void."
   ],
   "src": [
    "Microsoft: Async best practices",
    "https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/async-scenarios"
   ],
   "short": "Two sides waiting for each other"
  },
  {
   "id": "csharp/give-each-button-its-own-number",
   "kind": "bad",
   "when": "A toolbar",
   "title": "Give each button its own number",
   "why": "No description was given.",
   "code": [
    [" ", "for (int i = 0; i < 3; i++) {"],
    ["+", "    buttons[i].Click += (s, e) => Open(i);", "x"],
    [" ", "}"]
   ],
   "head": "Every button opens number 3.",
   "told": [
    "They all share the same <code>i</code>, and when somebody clicks, the loop has finished and i is 3.",
    "We made three, and got 3, 3, 3. Copy it first: <code>int n = i;</code>. A <code>foreach</code> doesn't have this problem."
   ],
   "src": [
    "Microsoft: Captured variables",
    "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/lambda-expressions"
   ],
   "short": "All buttons did the same thing"
  },
  {
   "id": "csharp/remove-the-spaces-from-the-username",
   "kind": "bad",
   "when": "A sign-up form",
   "title": "Remove the spaces from the username",
   "why": "No description was given.",
   "code": [
    ["+", "name.Replace(\" \", \"\");", "x"],
    [" ", "Save(name);"]
   ],
   "head": "Nothing changes.",
   "told": [
    "Text can't be changed in C#. <code>Replace</code> gives you a new one, and here it's thrown away.",
    "Write <code>name = name.Replace(\" \", \"\")</code>."
   ],
   "src": [
    "Microsoft: String.Replace",
    "https://learn.microsoft.com/en-us/dotnet/api/system.string.replace"
   ],
   "short": "Threw away the result"
  },
  {
   "id": "csharp/say-so-when-an-item-is-unknown",
   "kind": "bad",
   "when": "A warehouse",
   "title": "Say so when an item is unknown",
   "why": "No description was given.",
   "code": [
    [" ", "Dictionary<string, Item> items;"],
    [" ", ""],
    ["+", "var item = items[code];", "x"],
    ["+", "if (item == null)"],
    ["+", "    return \"Unknown item\";"]
   ],
   "head": "It crashes before it gets to the check.",
   "told": [
    "Asking a dictionary for a key it doesn't have throws a KeyNotFoundException. It never gives you null.",
    "Use <code>TryGetValue</code>. People coming from Java get caught by this all the time."
   ],
   "src": [
    "Microsoft: Dictionary indexer",
    "https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.dictionary-2.item"
   ],
   "short": "Crashed on an unknown item"
  },
  {
   "id": "csharp/round-to-whole-euros",
   "kind": "bad",
   "when": "An invoice",
   "title": "Round to whole euros",
   "why": "No description was given.",
   "code": [
    [" ", "int Euros(double amount) {"],
    ["+", "    return (int)Math.Round(amount);", "x"],
    [" ", "}"]
   ],
   "head": "2.50 becomes 2.",
   "told": [
    "By default, halves go to the nearest even number: 2.5 gives 2, 3.5 gives 4. We ran both.",
    "Say what you want: <code>MidpointRounding.AwayFromZero</code>."
   ],
   "src": [
    "Microsoft: Math.Round",
    "https://learn.microsoft.com/en-us/dotnet/api/system.math.round"
   ],
   "short": "Half a euro went missing"
  },
  {
   "id": "csharp/remove-people-who-left",
   "kind": "bad",
   "when": "A chat server",
   "title": "Remove people who left",
   "why": "No description was given.",
   "code": [
    ["+", "foreach (var user in users) {", "x2"],
    ["+", "    if (user.HasLeft)"],
    ["+", "        users.Remove(user);", "x"],
    ["+", "}"]
   ],
   "head": "It crashes when someone leaves.",
   "told": [
    "You can't change a list while a foreach is going through it. We ran it and got an InvalidOperationException.",
    "Use <code>users.RemoveAll(u => u.HasLeft)</code>."
   ],
   "src": [
    "Microsoft: List.RemoveAll",
    "https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.list-1.removeall"
   ],
   "short": "Changed the list while reading it",
   "near": "Yes. The loop and the remove can't live together."
  },
  {
   "id": "csharp/find-the-free-agent-or-null-if-there-isn-t-one",
   "kind": "bad",
   "when": "A help desk",
   "title": "Find the free agent, or null if there isn't one",
   "why": "No description was given.",
   "code": [
    ["+", "var agent = agents.Where(a => a.IsFree).First();", "x"],
    [" ", "if (agent == null)"],
    [" ", "    return \"Everyone is busy\";"]
   ],
   "head": "When everyone is busy, it crashes.",
   "told": [
    "<code>First</code> insists that there is one, and throws if there isn't. We ran it on an empty list.",
    "You wanted <code>FirstOrDefault</code>."
   ],
   "src": [
    "Microsoft: Enumerable.First",
    "https://learn.microsoft.com/en-us/dotnet/api/system.linq.enumerable.first"
   ],
   "short": "Nobody free, so it crashed"
  },
  {
   "id": "csharp/read-prices-from-a-file",
   "kind": "bad",
   "when": "A price import",
   "title": "Read prices from a file",
   "why": "They're written like 1.5.",
   "code": [
    [" ", "double Price(string text) {"],
    ["+", "    return double.Parse(text);", "x"],
    [" ", "}"]
   ],
   "head": "In Germany, 1.5 is 15.",
   "told": [
    "It reads numbers the way the computer's language writes them. In German the dot separates thousands, so it's ignored.",
    "We ran it with German settings and got 15. No error. Pass <code>CultureInfo.InvariantCulture</code>."
   ],
   "src": [
    "Microsoft: Double.Parse",
    "https://learn.microsoft.com/en-us/dotnet/api/system.double.parse"
   ],
   "short": "Ten times the price in Germany"
  },
  {
   "id": "csharp/create-the-list-only-when-needed",
   "kind": "fine",
   "when": "A cache",
   "title": "Create the list only when needed",
   "why": "No description was given.",
   "code": [
    ["-", "if (items == null)"],
    ["-", "    items = new List<Item>();"],
    ["+", "items ??= new List<Item>();"],
    [" ", "items.Add(item);"]
   ],
   "head": "Same thing, shorter.",
   "told": [
    "<code>??=</code> only assigns when the left side is null. We ran it."
   ],
   "src": [
    "Microsoft: ?? and ??=",
    "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/null-coalescing-operator"
   ],
   "short": "??= is fine"
  },
  {
   "id": "csharp/drop-the-braces-from-using",
   "kind": "fine",
   "when": "An export",
   "title": "Drop the braces from using",
   "why": "Will the file still be closed?",
   "code": [
    ["-", "using (var file = File.CreateText(path)) {"],
    ["-", "    file.Write(text);"],
    ["-", "}"],
    ["+", "using var file = File.CreateText(path);"],
    ["+", "file.Write(text);"]
   ],
   "head": "Yes, at the end of the method.",
   "told": [
    "Without braces, it's closed when the surrounding block ends. We checked the order: first the work, then the closing.",
    "If you need to read the file again in the same method, keep the braces."
   ],
   "src": [
    "Microsoft: using statement",
    "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/using"
   ],
   "short": "It closes at the end"
  },
  {
   "id": "csharp/compare-the-text-with",
   "kind": "fine",
   "when": "A login check",
   "title": "Compare the text with ==",
   "why": "No description was given.",
   "code": [
    ["-", "if (role.Equals(\"admin\")) {"],
    ["+", "if (role == \"admin\") {"],
    [" ", "    ShowAdminMenu();"],
    [" ", "}"]
   ],
   "head": "In C#, that's right.",
   "told": [
    "For strings, <code>==</code> compares the letters. We built the same word in two different ways, and it said true.",
    "It's even safer: if role is null, the old line crashes and this one doesn't. Java people, breathe."
   ],
   "src": [
    "Microsoft: String equality",
    "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/equality-operators"
   ],
   "short": "== compares the letters"
  },
  {
   "id": "csharp/check-for-null-and-count-in-one-go",
   "kind": "fine",
   "when": "A cart page",
   "title": "Check for null and count in one go",
   "why": "No description was given.",
   "code": [
    ["-", "if (items != null && items.Count > 0) {"],
    ["+", "if (items is { Count: > 0 }) {"],
    [" ", "    ShowCart(items);"],
    [" ", "}"]
   ],
   "head": "It checks for null too.",
   "told": [
    "This pattern only matches if there's an object at all. We ran it with null and got false, with no crash.",
    "Whether it's easier to read is another discussion."
   ],
   "src": [
    "Microsoft: Property patterns",
    "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/patterns"
   ],
   "short": "The pattern handles null"
  },
  {
   "id": "csharp/load-both-at-the-same-time",
   "kind": "fine",
   "when": "A dashboard",
   "title": "Load both at the same time",
   "why": "No description was given.",
   "code": [
    ["-", "var users = await GetUsers();"],
    ["-", "var orders = await GetOrders();"],
    ["+", "var usersTask = GetUsers();"],
    ["+", "var ordersTask = GetOrders();"],
    ["+", "var users = await usersTask;"],
    ["+", "var orders = await ordersTask;"]
   ],
   "head": "They really do run together.",
   "told": [
    "The work starts when you call the method, not when you await it. So both are already on their way.",
    "<code>Task.WhenAll</code> is the tidier way, especially when one of them can fail."
   ],
   "src": [
    "Microsoft: Start tasks concurrently",
    "https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/"
   ],
   "short": "Started together"
  },
  {
   "id": "csharp/take-the-pair-apart-in-the-loop",
   "kind": "fine",
   "when": "A price list",
   "title": "Take the pair apart in the loop",
   "why": "No description was given.",
   "code": [
    ["-", "foreach (var pair in prices) {"],
    ["-", "    Print(pair.Key, pair.Value);"],
    ["+", "foreach (var (name, price) in prices) {"],
    ["+", "    Print(name, price);"],
    [" ", "}"]
   ],
   "head": "Works on dictionaries.",
   "told": [
    "Each pair can be split into its two parts right there. We ran it.",
    "Nicer to read than Key and Value everywhere."
   ],
   "src": [
    "Microsoft: Deconstructing",
    "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/functional/deconstruct"
   ],
   "short": "Pairs can be split"
  }
 ]
});
