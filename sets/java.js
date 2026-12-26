add({
 "id": "java",
 "name": "Java",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. The search one is a true story.",
 "rounds": [
  {
   "id": "java/add-a-fast-search-for-sorted-arrays",
   "kind": "bad",
   "when": "A standard library, 1990s",
   "title": "Add a fast search for sorted arrays",
   "why": "Cut the array in half each time. Straight from a famous programming book.",
   "code": [
    ["+", "static int find(int[] a, int key) {"],
    ["+", "    int low = 0, high = a.length - 1;"],
    ["+", "    while (low <= high) {"],
    ["+", "        int mid = (low + high) / 2;", "x"],
    ["+", "        if (a[mid] < key) low = mid + 1;"],
    ["+", "        else if (a[mid] > key) high = mid - 1;"],
    ["+", "        else return mid;"],
    ["+", "    }"],
    ["+", "    return -1;"],
    ["+", "}"]
   ],
   "head": "It sat in Java itself for about nine years.",
   "told": [
    "With a huge array, <code>low + high</code> gets too big for an int and turns negative. We tried 1,200,000,000 + 1,300,000,000, and the \"middle\" came out as −897,483,648.",
    "Joshua Bloch, who wrote Java's version, told the story himself in 2006. The bug had been in the book too. The fix is <code>low + (high - low) / 2</code>."
   ],
   "src": [
    "Joshua Bloch: Nearly all binary searches are broken",
    "https://research.google/blog/extra-extra-read-all-about-it-nearly-all-binary-searches-and-mergesorts-are-broken/"
   ],
   "short": "Overflowed on huge arrays"
  },
  {
   "id": "java/remove-stringbuilder-from-the-order-message",
   "kind": "fine",
   "when": "A web shop",
   "title": "Remove StringBuilder from the order message",
   "why": "One line is easier to read than five.",
   "code": [
    ["-", "    StringBuilder sb = new StringBuilder();"],
    ["-", "    sb.append(\"Order \").append(id);"],
    ["-", "    sb.append(\" for \").append(name);"],
    ["-", "    return sb.toString();"],
    ["+", "    return \"Order \" + id + \" for \" + name;"]
   ],
   "head": "It's fine. Often it's even better.",
   "told": [
    "The old advice \"never join strings with +\" is about loops. In one expression the compiler builds the string in one go, and since Java 9 it can do that better than your StringBuilder.",
    "In a loop, the old advice still holds."
   ],
   "src": [
    "JEP 280: how Java joins strings",
    "https://openjdk.org/jeps/280"
   ],
   "short": "Joining strings with + is fine"
  },
  {
   "id": "java/let-people-cancel-a-ticket",
   "kind": "bad",
   "when": "A ticket office",
   "title": "Let people cancel a ticket",
   "why": "Takes the list of ticket numbers and removes the one that was cancelled.",
   "code": [
    [" ", "void cancel(List<Integer> tickets, int ticket) {"],
    ["+", "    tickets.remove(ticket);", "x"],
    [" ", "}"]
   ],
   "head": "It cancels somebody else's ticket.",
   "told": [
    "A list has two remove methods. Given an <code>int</code>, Java picks the one that means \"remove what's at this position\".",
    "We cancelled ticket 3 in [3, 7, 9, 1]. Ticket 3 stayed, and ticket 1 was gone. You need <code>tickets.remove(Integer.valueOf(ticket))</code>."
   ],
   "src": [
    "Java docs: List.remove(int)",
    "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html"
   ],
   "short": "Cancelled the wrong ticket"
  },
  {
   "id": "java/stop-creating-a-new-date-formatter-every-time",
   "kind": "bad",
   "when": "A busy web server",
   "title": "Stop creating a new date formatter every time",
   "why": "Creating one on every request is wasteful. Now everybody shares one.",
   "code": [
    ["+", "private static final SimpleDateFormat DAY =", "x"],
    ["+", "        new SimpleDateFormat(\"yyyy-MM-dd\");", "x2"],
    [" ", ""],
    [" ", "String format(Date d) {"],
    ["-", "    return new SimpleDateFormat(\"yyyy-MM-dd\").format(d);"],
    ["+", "    return DAY.format(d);"],
    [" ", "}"]
   ],
   "head": "Dates start mixing between users.",
   "told": [
    "SimpleDateFormat keeps its work in progress inside itself, so two requests at once scramble each other.",
    "We used one from 8 threads with a single correct date, and got hundreds of different wrong answers and errors. <code>DateTimeFormatter</code> is safe to share."
   ],
   "src": [
    "Java docs: SimpleDateFormat, Synchronization",
    "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/text/SimpleDateFormat.html"
   ],
   "short": "Mixed up dates between users",
   "near": "That's the one. You found it."
  },
  {
   "id": "java/use-null-as-the-key-for-the-default-handler",
   "kind": "fine",
   "when": "A plugin system",
   "title": "Use null as the key for the default handler",
   "why": "If no type matches, look up null and use that handler.",
   "code": [
    [" ", "Map<String, Handler> handlers = new HashMap<>();"],
    ["+", "handlers.put(null, defaultHandler);"],
    [" ", ""],
    [" ", "Handler find(String type) {"],
    [" ", "    Handler h = handlers.get(type);"],
    ["+", "    return h != null ? h : handlers.get(null);"],
    [" ", "}"]
   ],
   "head": "Ugly, but it works.",
   "told": [
    "HashMap allows one null key. It's in the documentation, and we ran it.",
    "Don't switch to ConcurrentHashMap or <code>Map.of</code> later, though. Those refuse null, and this line would crash."
   ],
   "src": [
    "Java docs: HashMap",
    "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html"
   ],
   "short": "A null key is allowed"
  },
  {
   "id": "java/only-let-owners-delete-a-document",
   "kind": "bad",
   "when": "A document store",
   "title": "Only let owners delete a document",
   "why": "Compare the two ids.",
   "code": [
    [" ", "void delete(Document doc, User user) {"],
    ["+", "    if (doc.getOwnerId() == user.getId()) {", "x"],
    [" ", "        documents.remove(doc);"],
    [" ", "    }"],
    [" ", "}"]
   ],
   "head": "It works for the first 127 users.",
   "told": [
    "The ids are <code>Long</code> objects, and <code>==</code> asks if they're the same object, not the same number. Java keeps ready-made objects for small numbers, so those match.",
    "We tried it: 127 equals 127, but 128 doesn't equal 128. Every test with small ids passes. Use <code>equals</code>."
   ],
   "src": [
    "Java docs: Long.valueOf",
    "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Long.html"
   ],
   "short": "Worked for 127 users"
  },
  {
   "id": "java/use-bigdecimal-for-the-tax-rate",
   "kind": "bad",
   "when": "A price calculator",
   "title": "Use BigDecimal for the tax rate",
   "why": "Never use double for money.",
   "code": [
    ["-", "double tax = 0.1;"],
    ["+", "BigDecimal tax = new BigDecimal(0.1);", "x"]
   ],
   "head": "It's still a double, just wearing a suit.",
   "told": [
    "<code>0.1</code> was already a double before BigDecimal saw it. We printed it and got 0.1000000000000000055511…",
    "Give it text: <code>new BigDecimal(\"0.1\")</code>."
   ],
   "src": [
    "Java docs: BigDecimal",
    "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/math/BigDecimal.html"
   ],
   "short": "Money that wasn't exact"
  },
  {
   "id": "java/check-that-the-customer-paid-the-right-amount",
   "kind": "bad",
   "when": "A checkout",
   "title": "Check that the customer paid the right amount",
   "why": "BigDecimal is exact, so equals is safe.",
   "code": [
    [" ", "boolean paidInFull(BigDecimal paid, BigDecimal price) {"],
    ["+", "    return paid.equals(price);", "x"],
    [" ", "}"]
   ],
   "head": "2.0 is not 2.00.",
   "told": [
    "For BigDecimal, <code>equals</code> also compares the number of decimals. We ran it: 2.0 equals 2.00 is false.",
    "So a customer who paid in full is told they didn't. Use <code>paid.compareTo(price) == 0</code>."
   ],
   "src": [
    "Java docs: BigDecimal.equals",
    "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/math/BigDecimal.html"
   ],
   "short": "Paid in full, still refused"
  },
  {
   "id": "java/always-return-how-many-rows-we-read",
   "kind": "bad",
   "when": "An import tool",
   "title": "Always return how many rows we read",
   "why": "Even if something goes wrong halfway.",
   "code": [
    [" ", "int readAll(File f) throws IOException {"],
    [" ", "    int rows = 0;"],
    [" ", "    try {"],
    [" ", "        rows = parse(f);"],
    ["+", "    } finally {"],
    ["+", "        return rows;", "x"],
    [" ", "    }"],
    [" ", "}"]
   ],
   "head": "Every error disappears.",
   "told": [
    "A <code>return</code> inside <code>finally</code> throws away the exception that was on its way out. No log, no crash, just 0.",
    "We ran it with a broken number and got a calm 0 back."
   ],
   "src": [
    "Java language rules: try-finally",
    "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html"
   ],
   "short": "Swallowed every error"
  },
  {
   "id": "java/spread-the-jobs-over-the-workers",
   "kind": "bad",
   "when": "A job queue",
   "title": "Spread the jobs over the workers",
   "why": "Hash the name, make it positive, take the remainder.",
   "code": [
    [" ", "Worker pick(String job) {"],
    ["+", "    int i = Math.abs(job.hashCode()) % workers.length;", "x"],
    [" ", "    return workers[i];"],
    [" ", "}"]
   ],
   "head": "Very rarely, it picks worker number −8.",
   "told": [
    "There's one number that has no positive twin: the smallest int. <code>Math.abs</code> gives it back unchanged, still negative.",
    "A job called \"polygenelubricants\" does it. We ran that one with 10 workers and got −8. Use <code>Math.floorMod</code>."
   ],
   "src": [
    "Java docs: Math.abs(int)",
    "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Math.html"
   ],
   "short": "Picked a negative worker"
  },
  {
   "id": "java/keep-people-signed-in-for-30-days",
   "kind": "bad",
   "when": "A login system",
   "title": "Keep people signed in for 30 days",
   "why": "Turn days into milliseconds. It goes in a long, so there's plenty of room.",
   "code": [
    ["+", "int days = 30;"],
    ["+", "long lifetime = days * 24 * 60 * 60 * 1000;", "x"]
   ],
   "head": "The session ended before it started.",
   "told": [
    "The whole sum is done with ints, and only then put into the long. By that time it has already overflowed.",
    "We got −1,702,967,296. With 24 days it works fine. Write <code>1000L</code>, first in the line, or use <code>Duration.ofDays(30)</code>."
   ],
   "src": [
    "Java language rules: Integer operations",
    "https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html"
   ],
   "short": "Signed in for minus 20 days"
  },
  {
   "id": "java/look-customers-up-by-email",
   "kind": "bad",
   "when": "A customer list",
   "title": "Look customers up by email",
   "why": "Turn the list into a map once, then lookups are fast.",
   "code": [
    ["+", "Map<String, Customer> byEmail = customers.stream()"],
    ["+", "    .collect(Collectors.toMap(", "x"],
    ["+", "        Customer::getEmail, c -> c));"]
   ],
   "head": "Two people share an email, and the page is down.",
   "told": [
    "toMap doesn't overwrite like <code>map.put</code> does. On a second identical key it throws an IllegalStateException.",
    "We ran it with the same address twice and it did. Say what should happen with a third argument, such as <code>(a, b) -> a</code>."
   ],
   "src": [
    "Java docs: Collectors.toMap",
    "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Collectors.html"
   ],
   "short": "Fell over a shared email"
  },
  {
   "id": "java/write-dates-with-dashes",
   "kind": "bad",
   "when": "A report",
   "title": "Write dates with dashes",
   "why": "Replace the dots in 12.04.2026.",
   "code": [
    [" ", "String withDashes(String date) {"],
    ["+", "    return date.replaceAll(\".\", \"-\");", "x"],
    [" ", "}"]
   ],
   "head": "You get ten dashes.",
   "told": [
    "<code>replaceAll</code> takes a pattern, and in a pattern a dot means \"any character\".",
    "We ran it: \"12.04.2026\" became \"----------\". The plain <code>replace(\".\", \"-\")</code> also replaces all of them. Badly named, yes."
   ],
   "src": [
    "Java docs: String.replaceAll",
    "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html"
   ],
   "short": "Turned dates into dashes"
  },
  {
   "id": "java/show-the-bonus-points",
   "kind": "bad",
   "when": "A loyalty program",
   "title": "Show the bonus points",
   "why": "Gold members get 100. The rest get whatever is stored, or null if nothing is.",
   "code": [
    [" ", "Integer points(Customer c) {"],
    ["+", "    return c.isGold() ? 100 : stored.get(c.getId());", "x"],
    [" ", "}"]
   ],
   "head": "A crash where there seems to be nothing to crash.",
   "told": [
    "One side is an int and the other an Integer, so Java turns both into an int. If the stored value is null, that fails with a NullPointerException.",
    "We ran it, and it did. Use a normal <code>if</code>, or <code>Integer.valueOf(100)</code>."
   ],
   "src": [
    "Java language rules: Conditional operator",
    "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html"
   ],
   "short": "Crashed on a hidden null"
  },
  {
   "id": "java/stop-closing-the-file-by-hand",
   "kind": "fine",
   "when": "A file reader",
   "title": "Stop closing the file by hand",
   "why": "No description was given.",
   "code": [
    ["-", "BufferedReader in = Files.newBufferedReader(path);"],
    ["-", "try {"],
    ["-", "    return in.readLine();"],
    ["-", "} finally {"],
    ["-", "    in.close();"],
    ["+", "try (BufferedReader in = Files.newBufferedReader(path)) {"],
    ["+", "    return in.readLine();"],
    [" ", "}"]
   ],
   "head": "It still gets closed.",
   "told": [
    "Anything opened in the brackets after <code>try</code> is closed for you, even after a return or an error. We checked the order: closed first, then the error is handled."
   ],
   "src": [
    "Java tutorial: try-with-resources",
    "https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html"
   ],
   "short": "It closes by itself"
  },
  {
   "id": "java/turn-the-comparison-around",
   "kind": "fine",
   "when": "A sign-up form",
   "title": "Turn the comparison around",
   "why": "It looks backwards, I know.",
   "code": [
    ["-", "if (answer.equals(\"yes\")) {"],
    ["+", "if (\"yes\".equals(answer)) {"],
    [" ", "    subscribe(user);"],
    [" ", "}"]
   ],
   "head": "Backwards, and safer.",
   "told": [
    "If <code>answer</code> is null, the old line crashes. The new one just says false, because \"yes\" is never null. We ran it with null.",
    "Some teams find it ugly. It's a matter of taste, not a bug."
   ],
   "src": [
    "Java docs: String.equals",
    "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html"
   ],
   "short": "\"yes\".equals is safer"
  },
  {
   "id": "java/leave-both-loops-when-a-seat-is-found",
   "kind": "fine",
   "when": "A seating plan",
   "title": "Leave both loops when a seat is found",
   "why": "Uses a label, so we don't need an extra variable.",
   "code": [
    ["+", "search:"],
    [" ", "for (Row row : rows) {"],
    [" ", "    for (Seat seat : row.seats()) {"],
    [" ", "        if (seat.isFree()) {"],
    [" ", "            found = seat;"],
    ["+", "            break search;"],
    [" ", "        }"],
    [" ", "    }"],
    [" ", "}"]
   ],
   "head": "Not goto. Real Java, and correct.",
   "told": [
    "A label lets <code>break</code> leave the outer loop. We ran it, and it stops both.",
    "Moving the loops into a method with <code>return</code> is often nicer to read. But there's no bug here."
   ],
   "src": [
    "Java tutorial: Branching statements",
    "https://docs.oracle.com/javase/tutorial/java/nutsandbolts/branch.html"
   ],
   "short": "Labels are real Java"
  },
  {
   "id": "java/check-for-odd-numbers-with",
   "kind": "fine",
   "when": "A game board",
   "title": "Check for odd numbers with &",
   "why": "No description was given.",
   "code": [
    [" ", "boolean isOdd(int n) {"],
    ["-", "    return n % 2 == 1;"],
    ["+", "    return (n & 1) == 1;"],
    [" ", "}"]
   ],
   "head": "It looks like showing off, but it fixes a bug.",
   "told": [
    "In Java, −3 % 2 is −1, so the old line said −3 is not odd. The new one gets it right. We ran both.",
    "<code>n % 2 != 0</code> is right too, and easier to read."
   ],
   "src": [
    "Java language rules: Remainder operator",
    "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html"
   ],
   "short": "The odd one was right"
  },
  {
   "id": "java/remove-the-null-check",
   "kind": "fine",
   "when": "A message handler",
   "title": "Remove the null check",
   "why": "No description was given.",
   "code": [
    ["-", "if (msg != null && msg instanceof String) {"],
    ["-", "    String text = (String) msg;"],
    ["-", "    show(text);"],
    ["+", "if (msg instanceof String text) {"],
    ["+", "    show(text);"],
    [" ", "}"]
   ],
   "head": "null was never going to get in.",
   "told": [
    "<code>null instanceof</code> anything is false, so the first check did nothing. We ran it.",
    "The new form, in Java since version 16, also makes the variable for you."
   ],
   "src": [
    "JEP 394: Pattern matching for instanceof",
    "https://openjdk.org/jeps/394"
   ],
   "short": "instanceof handles null"
  },
  {
   "id": "java/remove-all-the-break-lines",
   "kind": "fine",
   "when": "A calendar",
   "title": "Remove all the break lines",
   "why": "No description was given.",
   "code": [
    ["-", "switch (day) {"],
    ["-", "    case 6: case 7: price = 20; break;"],
    ["-", "    default: price = 12; break;"],
    ["+", "switch (day) {"],
    ["+", "    case 6, 7 -> price = 20;"],
    ["+", "    default   -> price = 12;"],
    [" ", "}"]
   ],
   "head": "Arrows don't fall through.",
   "told": [
    "With <code>-></code>, only that one line runs, so there's nothing to break out of. We ran it for a weekend and a weekday.",
    "With the old colon, forgetting <code>break</code> would have been a real bug."
   ],
   "src": [
    "JEP 361: Switch expressions",
    "https://openjdk.org/jeps/361"
   ],
   "short": "Arrow cases need no break"
  }
 ]
});
