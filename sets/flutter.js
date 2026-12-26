add({
 "id": "flutter",
 "name": "Flutter",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them.",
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
  }
 ]
});
