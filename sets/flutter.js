add({
 "id": "flutter",
 "name": "Flutter",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them, except where the answer says it comes from the documentation.",
 "rounds": [
  {
   "id": "flutter/show-the-name-when-it-s-loaded",
   "kind": "bad",
   "when": "A profile page",
   "title": "Show the name when it's loaded",
   "why": "Fetch it, then update the screen.",
   "code": [
    [" ", "Future<void> load() async {"],
    [" ", "    final name = await api.fetchName();"],
    ["+", "    setState(() => _name = name);", "x"],
    [" ", "}"]
   ],
   "head": "Go back too quickly, and it throws an error.",
   "told": [
    "If the user leaves while it's loading, the page no longer exists, and you're updating something that's gone.",
    "We ran it and got \"setState() called after dispose()\". Add <code>if (!mounted) return;</code> before it."
   ],
   "src": [
    "Flutter docs: State.mounted",
    "https://api.flutter.dev/flutter/widgets/State/mounted.html"
   ],
   "short": "Updated a page that was gone"
  },
  {
   "id": "flutter/set-up-the-brush-in-one-go",
   "kind": "fine",
   "when": "A drawing app",
   "title": "Set up the brush in one go",
   "why": "Shorter, with no extra lines.",
   "code": [
    ["-", "final paint = Paint();"],
    ["-", "paint.color = Colors.red;"],
    ["-", "paint.strokeWidth = 3;"],
    ["+", "final paint = Paint()"],
    ["+", "  ..color = Colors.red"],
    ["+", "  ..strokeWidth = 3;"]
   ],
   "head": "Two dots, no mistake.",
   "told": [
    "This is a cascade. It sets each value and hands back the Paint, not the last value.",
    "We ran it: you get the object, with both values set."
   ],
   "src": [
    "Dart docs: Cascade notation",
    "https://dart.dev/language/operators#cascade-notation"
   ],
   "short": "Two dots are fine"
  },
  {
   "id": "flutter/load-the-results",
   "kind": "bad",
   "when": "A search page",
   "title": "Load the results",
   "why": "FutureBuilder shows a spinner until they arrive.",
   "code": [
    [" ", "Widget build(BuildContext context) {"],
    [" ", "    return FutureBuilder("],
    ["+", "        future: api.search(query),", "x"],
    [" ", "        builder: (context, snap) => Results(snap.data),"],
    [" ", "    );"],
    [" ", "}"]
   ],
   "head": "It searches again every time the screen redraws.",
   "told": [
    "<code>build</code> can run many times: when you rotate, when the keyboard opens, when a parent changes. Each time starts a new request.",
    "We redrew a page three times without changing anything, and it kept sending new requests. Start it in <code>initState</code> and keep it."
   ],
   "src": [
    "Flutter docs: FutureBuilder",
    "https://api.flutter.dev/flutter/widgets/FutureBuilder-class.html"
   ],
   "short": "Asked the server on every redraw"
  },
  {
   "id": "flutter/use-late-for-the-controller",
   "kind": "fine",
   "when": "A video page",
   "title": "Use late for the controller",
   "why": "It gets its value in initState, so it isn't null when we need it.",
   "code": [
    [" ", "class _VideoState extends State<Video> {"],
    ["-", "    VideoController? controller;"],
    ["+", "    late final VideoController controller;"],
    [" ", ""],
    [" ", "    @override"],
    [" ", "    void initState() {"],
    [" ", "        super.initState();"],
    ["+", "        controller = VideoController(widget.url);"],
    [" ", "    }"],
    [" ", "}"]
   ],
   "head": "That's what late is for.",
   "told": [
    "<code>late</code> means \"I promise to set this before anyone reads it\". And initState always runs before the first build.",
    "Break the promise and it throws an error, which is better than a silent null."
   ],
   "src": [
    "Dart docs: Late variables",
    "https://dart.dev/language/variables#late-variables"
   ],
   "short": "late is right here"
  },
  {
   "id": "flutter/add-a-text-field-with-some-starting-text",
   "kind": "bad",
   "when": "A notes app",
   "title": "Add a text field with some starting text",
   "why": "The controller holds the text.",
   "code": [
    [" ", "Widget build(BuildContext context) {"],
    ["+", "    final text = TextEditingController(text: \"Hello\");", "x"],
    [" ", "    return TextField(controller: text);"],
    [" ", "}"]
   ],
   "head": "What you typed disappears.",
   "told": [
    "Every redraw makes a new controller, with \"Hello\" in it again.",
    "We typed something, redrew the page and were back to \"Hello\". Create it once in the state, and dispose of it at the end."
   ],
   "src": [
    "Flutter docs: TextEditingController",
    "https://api.flutter.dev/flutter/widgets/TextEditingController-class.html"
   ],
   "short": "Lost what you typed"
  },
  {
   "id": "flutter/put-the-list-under-the-title",
   "kind": "bad",
   "when": "A shop page",
   "title": "Put the list under the title",
   "why": "No description was given.",
   "code": [
    [" ", "Column("],
    [" ", "  children: ["],
    [" ", "    Text(\"Products\"),"],
    ["+", "    ListView(children: products),", "x"],
    [" ", "  ],"],
    [" ", ")"]
   ],
   "head": "An error instead of a page.",
   "told": [
    "The list wants to be as tall as it can, and the column lets it. Neither gives a height, so Flutter gives up.",
    "We ran it and got errors. Wrap the list in <code>Expanded</code>."
   ],
   "src": [
    "Flutter docs: Common errors",
    "https://docs.flutter.dev/testing/common-errors"
   ],
   "short": "A list with no height"
  },
  {
   "id": "flutter/tell-the-user-if-saving-fails",
   "kind": "bad",
   "when": "A notes app",
   "title": "Tell the user if saving fails",
   "why": "No description was given.",
   "code": [
    [" ", "void onSave() {"],
    [" ", "  try {"],
    ["+", "    save(note);   // Future<void> save(...)", "x"],
    [" ", "  } catch (e) {"],
    [" ", "    showError(e);"],
    [" ", "  }"],
    [" ", "}"]
   ],
   "head": "The error never gets there.",
   "told": [
    "Without <code>await</code>, the try block is over long before saving fails.",
    "We ran it: no message, but an unhandled exception a moment later. Make it <code>async</code> and await it."
   ],
   "src": [
    "Dart docs: Handling errors",
    "https://dart.dev/libraries/async/async-await#handling-errors"
   ],
   "short": "Nobody caught the error"
  },
  {
   "id": "flutter/make-it-the-last-day-of-the-month",
   "kind": "bad",
   "when": "A booking app",
   "title": "Make it the last day of the month",
   "why": "31 always works, right?",
   "code": [
    [" ", "DateTime lastDay(int year, int month) {"],
    ["+", "  return DateTime(year, month, 31);", "x"],
    [" ", "}"]
   ],
   "head": "In February you get 3 March.",
   "told": [
    "Dart doesn't complain about 31 February. It counts on into March. We ran it for 2026.",
    "The trick is day 0 of the next month: <code>DateTime(year, month + 1, 0)</code>."
   ],
   "src": [
    "Dart docs: DateTime",
    "https://api.dart.dev/dart-core/DateTime-class.html"
   ],
   "short": "February ended in March"
  },
  {
   "id": "flutter/read-the-number-the-user-typed",
   "kind": "bad",
   "when": "A quantity field",
   "title": "Read the number the user typed",
   "why": "No description was given.",
   "code": [
    [" ", "onChanged: (text) {"],
    ["+", "  final n = int.parse(text);", "x"],
    [" ", "  setState(() => quantity = n);"],
    [" ", "}"]
   ],
   "head": "Clear the field, and it throws.",
   "told": [
    "An empty text isn't a number, and <code>int.parse</code> throws a FormatException. This runs on every key press.",
    "<code>int.tryParse(text) ?? 0</code> keeps calm. We ran it with \"12a\"."
   ],
   "src": [
    "Dart docs: int.tryParse",
    "https://api.dart.dev/dart-core/int/tryParse.html"
   ],
   "short": "An empty field threw an error"
  },
  {
   "id": "flutter/count-the-taps",
   "kind": "bad",
   "when": "A counter",
   "title": "Count the taps",
   "why": "No description was given.",
   "code": [
    ["+", "class Counter extends StatelessWidget {", "x"],
    [" ", "  int count = 0;"],
    [" ", ""],
    [" ", "  Widget build(BuildContext context) => TextButton("],
    ["+", "    onPressed: () => count++,", "x2"],
    [" ", "    child: Text(\"$count\"),"],
    [" ", "  );"],
    [" ", "}"]
   ],
   "head": "It always shows 0.",
   "told": [
    "The number goes up, but nobody tells Flutter to draw again.",
    "We tapped it and it still said 0. It needs a StatefulWidget and <code>setState</code>."
   ],
   "src": [
    "Flutter docs: StatefulWidget",
    "https://api.flutter.dev/flutter/widgets/StatefulWidget-class.html"
   ],
   "short": "Counted in secret",
   "near": "Yes: it counts, and nothing redraws."
  },
  {
   "id": "flutter/send-them-all-then-say-it-s-done",
   "kind": "bad",
   "when": "A newsletter",
   "title": "Send them all, then say it's done",
   "why": "No description was given.",
   "code": [
    ["+", "users.forEach((u) async {", "x"],
    ["+", "  await sendEmail(u);", "x2"],
    ["+", "});"],
    [" ", "showMessage(\"All sent\");"]
   ],
   "head": "It says \"All sent\" before the first one goes out.",
   "told": [
    "<code>forEach</code> doesn't wait for async functions. It starts them and moves on.",
    "We ran it, and \"all sent\" came first. Use a normal <code>for</code> loop with await."
   ],
   "src": [
    "Dart docs: Asynchronous programming",
    "https://dart.dev/libraries/async/async-await"
   ],
   "short": "Said done before it was",
   "near": "That await works. The trouble is that nobody waits for it."
  },
  {
   "id": "flutter/remove-the-empty-looking-dispose",
   "kind": "bad",
   "when": "A loading animation",
   "title": "Remove the empty-looking dispose",
   "why": "It's only clean-up.",
   "code": [
    [" ", "class _SpinnerState extends State<Spinner>"],
    [" ", "    with SingleTickerProviderStateMixin {"],
    [" ", "  late final spin = AnimationController(vsync: this);"],
    [" ", ""],
    ["-", "  @override", "x"],
    ["-", "  void dispose() {"],
    ["-", "    spin.dispose();", "x2"],
    ["-", "    super.dispose();"],
    ["-", "  }"],
    [" ", "}"]
   ],
   "head": "The animation runs on after the page is gone.",
   "told": [
    "The controller keeps ticking for a widget that no longer exists.",
    "We ran it without: \"was disposed with an active Ticker\". Whatever you create in a State, dispose of it there."
   ],
   "src": [
    "Flutter docs: AnimationController",
    "https://api.flutter.dev/flutter/animation/AnimationController-class.html"
   ],
   "short": "The animation never stopped",
   "near": "Exactly, that was the line that mattered."
  },
  {
   "id": "flutter/show-an-icon-next-to-the-message",
   "kind": "bad",
   "when": "A message list",
   "title": "Show an icon next to the message",
   "why": "No description was given.",
   "code": [
    [" ", "Row("],
    [" ", "  children: ["],
    [" ", "    Icon(Icons.mail),"],
    ["+", "    Text(message),", "x"],
    [" ", "  ],"],
    [" ", ")"]
   ],
   "head": "Long messages run off the screen.",
   "told": [
    "A Row lets its children be as wide as they like, so the text doesn't wrap. You see yellow and black stripes.",
    "We ran it with a long text and it overflowed. With <code>Expanded</code> around the text it was fine."
   ],
   "src": [
    "Flutter docs: Row",
    "https://api.flutter.dev/flutter/widgets/Row-class.html"
   ],
   "short": "Ran off the screen"
  },
  {
   "id": "flutter/keep-a-copy-so-we-can-undo",
   "kind": "bad",
   "when": "A to-do app",
   "title": "Keep a copy so we can undo",
   "why": "No description was given.",
   "code": [
    ["+", "final before = tasks;", "x"],
    [" ", "tasks.removeLast();"],
    [" ", ""],
    [" ", "void undo() => setState(() => tasks = before);"]
   ],
   "head": "Undo does nothing.",
   "told": [
    "That's not a copy, it's the same list with a second name. Remove from one, and it's gone from both.",
    "We ran it. Use <code>[...tasks]</code> or <code>tasks.toList()</code>."
   ],
   "src": [
    "Dart docs: Lists",
    "https://dart.dev/language/collections#lists"
   ],
   "short": "Undo had nothing to undo"
  },
  {
   "id": "flutter/set-a-name-if-there-isn-t-one",
   "kind": "fine",
   "when": "A profile page",
   "title": "Set a name if there isn't one",
   "why": "No description was given.",
   "code": [
    ["-", "if (name == null) {"],
    ["-", "  name = \"Guest\";"],
    ["-", "}"],
    ["+", "name ??= \"Guest\";"]
   ],
   "head": "Same thing, shorter.",
   "told": [
    "It only assigns when the variable is null. We ran it."
   ],
   "src": [
    "Dart docs: Assignment operators",
    "https://dart.dev/language/operators#assignment-operators"
   ],
   "short": "??= is fine"
  },
  {
   "id": "flutter/show-the-sale-banner-only-when-there-s-a-sale",
   "kind": "fine",
   "when": "A shop page",
   "title": "Show the sale banner only when there's a sale",
   "why": "No description was given.",
   "code": [
    [" ", "children: ["],
    [" ", "  Header(),"],
    ["-", "  isSale ? SaleBanner() : Container(),"],
    ["+", "  if (isSale) SaleBanner(),"],
    [" ", "  ProductList(),"],
    [" ", "]"]
   ],
   "head": "Yes, if works inside a list.",
   "told": [
    "When it's false, nothing is added at all, not even an empty box. We ran it."
   ],
   "src": [
    "Dart docs: Control-flow operators",
    "https://dart.dev/language/collections#control-flow-operators"
   ],
   "short": "if inside a list works"
  },
  {
   "id": "flutter/add-the-extra-items-to-the-list",
   "kind": "fine",
   "when": "A menu",
   "title": "Add the extra items to the list",
   "why": "No description was given.",
   "code": [
    [" ", "children: ["],
    [" ", "  HomeButton(),"],
    ["-", "  extraButtons[0],"],
    ["-", "  extraButtons[1],"],
    ["+", "  ...extraButtons,"],
    [" ", "  LogoutButton(),"],
    [" ", "]"]
   ],
   "head": "Three dots unpack the list.",
   "told": [
    "Each item is put in as if you'd written it there. We ran it.",
    "The old line also crashed whenever there weren't two of them."
   ],
   "src": [
    "Dart docs: Spread operators",
    "https://dart.dev/language/collections#spread-operators"
   ],
   "short": "... unpacks a list"
  },
  {
   "id": "flutter/call-setstate-with-nothing-in-it",
   "kind": "fine",
   "when": "A counter",
   "title": "Call setState with nothing in it",
   "why": "The change is made just before.",
   "code": [
    [" ", "void add() {"],
    [" ", "  count++;"],
    ["+", "  setState(() {});"],
    [" ", "}"]
   ],
   "head": "It looks lazy, but it works.",
   "told": [
    "<code>setState</code> only says \"draw me again\". It doesn't look at what changed. We ran it, and the new number showed.",
    "Putting the change inside is still nicer, because it shows what the redraw is for."
   ],
   "src": [
    "Flutter docs: setState",
    "https://api.flutter.dev/flutter/widgets/State/setState.html"
   ],
   "short": "An empty setState still redraws"
  },
  {
   "id": "flutter/give-each-row-a-key",
   "kind": "fine",
   "when": "A to-do list",
   "title": "Give each row a key",
   "why": "No description was given.",
   "code": [
    [" ", "ListView("],
    [" ", "  children: ["],
    [" ", "    for (final t in tasks)"],
    ["-", "      TaskRow(task: t),"],
    ["+", "      TaskRow(key: ValueKey(t.id), task: t),"],
    [" ", "  ],"],
    [" ", ")"]
   ],
   "head": "Right, and worth doing.",
   "told": [
    "Without keys, Flutter matches rows by their position. Remove the first, and its checkbox or typed text can end up on the next one.",
    "This one comes from the documentation."
   ],
   "src": [
    "Flutter docs: When to use keys",
    "https://api.flutter.dev/flutter/foundation/Key-class.html"
   ],
   "short": "Keys keep rows apart"
  },
  {
   "id": "flutter/add-const-everywhere",
   "kind": "fine",
   "when": "An about page",
   "title": "Add const everywhere",
   "why": "The editor suggested it.",
   "code": [
    ["-", "return Padding("],
    ["-", "  padding: EdgeInsets.all(16),"],
    ["-", "  child: Text(\"Version 1\"),"],
    ["+", "return const Padding("],
    ["+", "  padding: EdgeInsets.all(16),"],
    ["+", "  child: Text(\"Version 1\"),"],
    [" ", ");"]
   ],
   "head": "Listen to the editor.",
   "told": [
    "A const widget is built once and used again, so Flutter can skip it when the page redraws.",
    "If something inside can change, it won't compile. So you can't get it wrong."
   ],
   "src": [
    "Flutter docs: Performance best practices",
    "https://docs.flutter.dev/perf/best-practices"
   ],
   "short": "const is safe"
  }
 ]
});
