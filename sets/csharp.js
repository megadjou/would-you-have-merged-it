add({
 "id": "csharp",
 "name": "C#",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them, except the HttpClient one, which comes from Microsoft's documentation.",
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
  }
 ]
});
