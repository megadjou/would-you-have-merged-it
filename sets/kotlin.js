add({
 "id": "kotlin",
 "name": "Kotlin",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them, except where the answer says it comes from the documentation.",
 "rounds": [
  {
   "id": "kotlin/go-through-all-the-photos",
   "kind": "bad",
   "when": "A photo gallery",
   "title": "Go through all the photos",
   "why": "From the first to the last.",
   "code": [
    ["+", "for (i in 0..photos.size) {", "x"],
    ["+", "    show(photos[i])"],
    ["+", "}"]
   ],
   "head": "It crashes after the last photo.",
   "told": [
    "<code>0..size</code> includes size itself, so it goes one step too far.",
    "You see every photo, then it falls over. Use <code>photos.indices</code> or <code>0..&lt;photos.size</code>."
   ],
   "src": [
    "Kotlin docs: Ranges",
    "https://kotlinlang.org/docs/ranges.html"
   ],
   "short": "One step too far"
  },
  {
   "id": "kotlin/drop-the-else-from-when",
   "kind": "fine",
   "when": "A game",
   "title": "Drop the else from when",
   "why": "There are only two levels, so an else can never run.",
   "code": [
    [" ", "enum class Level { EASY, HARD }"],
    [" ", ""],
    [" ", "fun lives(level: Level) = when (level) {"],
    [" ", "    Level.EASY -> 5"],
    [" ", "    Level.HARD -> 1"],
    ["-", "    else -> 3"],
    [" ", "}"]
   ],
   "head": "Better without it.",
   "told": [
    "The compiler knows every value of an enum, so it checks that you covered them all.",
    "Add a third level later and this stops compiling, which is what you want. With the <code>else</code>, the new level would get 3 lives and nobody would notice."
   ],
   "src": [
    "Kotlin docs: when expressions",
    "https://kotlinlang.org/docs/control-flow.html#when-expressions-and-statements"
   ],
   "short": "when doesn't need else here"
  },
  {
   "id": "kotlin/skip-users-who-turned-off-email",
   "kind": "bad",
   "when": "A newsletter",
   "title": "Skip users who turned off email",
   "why": "Return early if they don't want it.",
   "code": [
    [" ", "fun sendAll(users: List<User>) {"],
    [" ", "    users.forEach {"],
    ["+", "        if (!it.wantsEmail) return", "x"],
    [" ", "        sendEmail(it)"],
    [" ", "    }"],
    [" ", "}"]
   ],
   "head": "One \"no\" stops it for everybody after.",
   "told": [
    "Here <code>return</code> leaves the whole function, not just this round.",
    "We had Ann (yes), Bob (no) and Cy (yes). Only Ann got the email. You want <code>return@forEach</code>."
   ],
   "src": [
    "Kotlin docs: Returns and jumps",
    "https://kotlinlang.org/docs/returns.html"
   ],
   "short": "One no stopped everybody"
  },
  {
   "id": "kotlin/keep-going-when-something-fails",
   "kind": "bad",
   "when": "A sync job",
   "title": "Keep going when something fails",
   "why": "Catch everything, log it, try again.",
   "code": [
    [" ", "suspend fun syncForever() {"],
    [" ", "    while (true) {"],
    [" ", "        try {"],
    [" ", "            sync()"],
    [" ", "            delay(60_000)"],
    ["+", "        } catch (e: Exception) {", "x"],
    ["+", "            log(\"sync failed\", e)"],
    ["+", "        }"],
    [" ", "    }"],
    [" ", "}"]
   ],
   "head": "You can't stop it any more.",
   "told": [
    "Kotlin cancels a coroutine by throwing a CancellationException. This catches that too, logs it and carries on.",
    "So it keeps spinning after the screen is closed. Throw it again: <code>if (e is CancellationException) throw e</code>."
   ],
   "src": [
    "Kotlin docs: Cancellation is cooperative",
    "https://kotlinlang.org/docs/cancellation-and-timeouts.html"
   ],
   "short": "Could never be cancelled"
  },
  {
   "id": "kotlin/use-val-for-the-cart",
   "kind": "fine",
   "when": "A shopping cart",
   "title": "Use val for the cart",
   "why": "It never gets replaced.",
   "code": [
    ["-", "var cart = mutableListOf<Item>()"],
    ["+", "val cart = mutableListOf<Item>()"],
    [" ", ""],
    [" ", "fun add(item: Item) {"],
    [" ", "    cart.add(item)"],
    [" ", "}"]
   ],
   "head": "val doesn't mean frozen.",
   "told": [
    "It means the name always points to the same list. The list itself can still change.",
    "We ran it. If you really want it frozen, use <code>listOf</code>, not <code>val</code>."
   ],
   "src": [
    "Kotlin docs: Mutable and read-only collections",
    "https://kotlinlang.org/docs/collections-overview.html"
   ],
   "short": "val lists can still grow"
  },
  {
   "id": "kotlin/show-the-user-s-name",
   "kind": "bad",
   "when": "A profile page",
   "title": "Show the user's name",
   "why": "Everybody has a name.",
   "code": [
    [" ", "fun title(user: User): String {"],
    ["+", "    return user.name!!.uppercase()", "x"],
    [" ", "}"]
   ],
   "head": "The first user without a name crashes it.",
   "told": [
    "Two exclamation marks mean \"trust me, it's not null\". Kotlin does, and throws a NullPointerException when you're wrong.",
    "Use <code>user.name?.uppercase() ?: \"Guest\"</code>."
   ],
   "src": [
    "Kotlin docs: Null safety",
    "https://kotlinlang.org/docs/null-safety.html"
   ],
   "short": "Trusted a null"
  },
  {
   "id": "kotlin/use-three-equals-signs-to-be-strict",
   "kind": "bad",
   "when": "A login check",
   "title": "Use three equals signs to be strict",
   "why": "Like in JavaScript.",
   "code": [
    ["-", "if (role == \"admin\") {"],
    ["+", "if (role === \"admin\") {", "x"],
    [" ", "    showAdminMenu()"],
    [" ", "}"]
   ],
   "head": "Admins lose their menu.",
   "told": [
    "In Kotlin, <code>===</code> asks if it's the very same object. Text that comes from a database or a file never is.",
    "We built the same word at runtime: <code>==</code> said true, <code>===</code> said false."
   ],
   "src": [
    "Kotlin docs: Equality",
    "https://kotlinlang.org/docs/equality.html"
   ],
   "short": "Same word, different object"
  },
  {
   "id": "kotlin/set-the-token-after-login",
   "kind": "bad",
   "when": "An API client",
   "title": "Set the token after login",
   "why": "lateinit, because we don't have it yet.",
   "code": [
    [" ", "class Api {"],
    ["+", "    lateinit var token: String", "x2"],
    [" ", ""],
    [" ", "    fun login(name: String) { token = fetchToken(name) }"],
    ["+", "    fun header() = \"Bearer $token\"", "x"],
    [" ", "}"]
   ],
   "head": "Call anything before login, and it crashes.",
   "told": [
    "<code>lateinit</code> is a promise that you'll set it before anyone reads it. Nothing here makes sure of that.",
    "We ran it: UninitializedPropertyAccessException. A nullable token would make you handle the case."
   ],
   "src": [
    "Kotlin docs: Late-initialized properties",
    "https://kotlinlang.org/docs/properties.html#late-initialized-properties-and-variables"
   ],
   "short": "Read before it was set",
   "near": "Right. That promise gets broken in header()."
  },
  {
   "id": "kotlin/find-a-free-agent-or-null",
   "kind": "bad",
   "when": "A help desk",
   "title": "Find a free agent, or null",
   "why": "No description was given.",
   "code": [
    ["+", "val agent = agents.first { it.isFree }", "x"],
    [" ", "if (agent == null) {"],
    [" ", "    return \"Everyone is busy\""],
    [" ", "}"]
   ],
   "head": "When everyone is busy, it crashes.",
   "told": [
    "<code>first</code> throws if nothing matches. We ran it and got a NoSuchElementException.",
    "You wanted <code>firstOrNull</code>. The compiler even warns that this check is always false."
   ],
   "src": [
    "Kotlin docs: Retrieve single elements",
    "https://kotlinlang.org/docs/collection-elements.html"
   ],
   "short": "Nobody free, so it crashed"
  },
  {
   "id": "kotlin/read-the-age",
   "kind": "bad",
   "when": "A sign-up form",
   "title": "Read the age",
   "why": "No description was given.",
   "code": [
    ["+", "val age = ageField.text.toString().toInt()", "x"],
    [" ", "if (age < 18) showError()"]
   ],
   "head": "An empty field crashes the app.",
   "told": [
    "<code>toInt</code> throws when the text isn't a number, and an empty field isn't one. We tried \"12a\".",
    "<code>toIntOrNull()</code> gives you null, and you can show a message."
   ],
   "src": [
    "Kotlin docs: Strings to numbers",
    "https://kotlinlang.org/api/core/kotlin-stdlib/kotlin.text/to-int-or-null.html"
   ],
   "short": "Crashed on an empty field"
  },
  {
   "id": "kotlin/work-on-a-copy-of-the-order",
   "kind": "bad",
   "when": "An order screen",
   "title": "Work on a copy of the order",
   "why": "No description was given.",
   "code": [
    [" ", "data class Order(val items: MutableList<Item>)"],
    [" ", ""],
    ["+", "val draft = order.copy()", "x"],
    ["+", "draft.items.add(gift)"]
   ],
   "head": "The real order got the gift too.",
   "told": [
    "<code>copy()</code> makes a new Order, but it points to the same list.",
    "We added to the copy, and the original had two items. Copy the list as well: <code>order.copy(items = order.items.toMutableList())</code>."
   ],
   "src": [
    "Kotlin docs: Data classes, copying",
    "https://kotlinlang.org/docs/data-classes.html#copying"
   ],
   "short": "Changed the original too"
  },
  {
   "id": "kotlin/save-only-if-something-changed",
   "kind": "bad",
   "when": "A settings page",
   "title": "Save only if something changed",
   "why": "Data classes compare themselves.",
   "code": [
    [" ", "data class User(val name: String) {"],
    ["+", "    var email = \"\"", "x"],
    [" ", "}"],
    [" ", ""],
    [" ", "fun save(old: User, new: User) {"],
    [" ", "    if (old == new) return"],
    [" ", "    database.write(new)"],
    [" ", "}"]
   ],
   "head": "A new email is never saved.",
   "told": [
    "A data class only compares what's in the round brackets. The email is outside, so it's ignored.",
    "We ran it with two different emails, and it said they're equal."
   ],
   "src": [
    "Kotlin docs: Properties in the class body",
    "https://kotlinlang.org/docs/data-classes.html#properties-declared-in-the-class-body"
   ],
   "short": "Didn't see the new email"
  },
  {
   "id": "kotlin/show-the-progress-in-percent",
   "kind": "bad",
   "when": "A download screen",
   "title": "Show the progress in percent",
   "why": "No description was given.",
   "code": [
    [" ", "fun percent(done: Int, total: Int): Int {"],
    ["+", "    return done / total * 100", "x"],
    [" ", "}"]
   ],
   "head": "0%, 0%, 0%, done.",
   "told": [
    "Dividing two Ints drops everything after the point, so 1 of 4 is 0. We ran it.",
    "Multiply first: <code>done * 100 / total</code>."
   ],
   "src": [
    "Kotlin docs: Division of integers",
    "https://kotlinlang.org/docs/numbers.html#division-of-integers"
   ],
   "short": "Stuck at zero percent"
  },
  {
   "id": "kotlin/load-the-data-when-the-button-is-tapped",
   "kind": "bad",
   "when": "A phone app",
   "title": "Load the data when the button is tapped",
   "why": "No description was given.",
   "code": [
    [" ", "button.setOnClickListener {"],
    ["+", "    val news = runBlocking { api.loadNews() }", "x"],
    [" ", "    show(news)"],
    [" ", "}"]
   ],
   "head": "The app freezes until the network answers.",
   "told": [
    "<code>runBlocking</code> does what it says: it blocks this thread, and this is the one that draws the screen.",
    "With a slow connection, Android asks the user if they want to close your app. Use <code>lifecycleScope.launch</code>. This one comes from the documentation."
   ],
   "src": [
    "Kotlin docs: Coroutines basics",
    "https://kotlinlang.org/docs/coroutines-basics.html"
   ],
   "short": "Froze the screen"
  },
  {
   "id": "kotlin/shorter-check-for-a-missing-name",
   "kind": "fine",
   "when": "A welcome page",
   "title": "Shorter check for a missing name",
   "why": "No description was given.",
   "code": [
    ["-", "val name = if (user != null && user.name != null)"],
    ["-", "    user.name else \"Guest\""],
    ["+", "val name = user?.name ?: \"Guest\""]
   ],
   "head": "Covers both cases.",
   "told": [
    "If the user or the name is null, you get \"Guest\". The <code>?:</code> is called the Elvis operator. Turn your head to the left."
   ],
   "src": [
    "Kotlin docs: Elvis operator",
    "https://kotlinlang.org/docs/null-safety.html#elvis-operator"
   ],
   "short": "Elvis handles both"
  },
  {
   "id": "kotlin/replace-equals-with",
   "kind": "fine",
   "when": "A login check",
   "title": "Replace equals with ==",
   "why": "No description was given.",
   "code": [
    ["-", "if (name.equals(saved)) {"],
    ["+", "if (name == saved) {"],
    [" ", "    welcome()"],
    [" ", "}"]
   ],
   "head": "In Kotlin that's the right one.",
   "told": [
    "<code>==</code> calls equals for you, and it also copes with null. We ran it with two separately built words.",
    "Coming from Java, it takes a while to trust it."
   ],
   "src": [
    "Kotlin docs: Structural equality",
    "https://kotlinlang.org/docs/equality.html#structural-equality"
   ],
   "short": "== compares the content"
  },
  {
   "id": "kotlin/replace-three-functions-with-one",
   "kind": "fine",
   "when": "A mail sender",
   "title": "Replace three functions with one",
   "why": "No description was given.",
   "code": [
    ["-", "fun send(to: String) = send(to, \"Hello\")"],
    ["-", "fun send(to: String, subject: String) ="],
    ["-", "    send(to, subject, false)"],
    ["-", "fun send(to: String, subject: String, urgent: Boolean) {"],
    ["+", "fun send(to: String, subject: String = \"Hello\","],
    ["+", "         urgent: Boolean = false) {"],
    [" ", "    mailer.send(to, subject, urgent)"],
    [" ", "}"]
   ],
   "head": "All the old calls still work.",
   "told": [
    "Callers can leave out what has a default, or name just the one they want: <code>send(\"ann\", urgent = true)</code>.",
    "Only Java code that calls this needs <code>@JvmOverloads</code>."
   ],
   "src": [
    "Kotlin docs: Default arguments",
    "https://kotlinlang.org/docs/functions.html#parameters-with-default-values"
   ],
   "short": "Defaults replace overloads"
  },
  {
   "id": "kotlin/turn-the-class-into-an-object",
   "kind": "fine",
   "when": "A settings holder",
   "title": "Turn the class into an object",
   "why": "No description was given.",
   "code": [
    ["-", "class Config private constructor() {"],
    ["-", "    companion object { val instance = Config() }"],
    ["+", "object Config {"],
    [" ", "    val timeout = 30"],
    [" ", "}"]
   ],
   "head": "One instance, made for you.",
   "told": [
    "An <code>object</code> exists exactly once, and is created safely the first time it's used.",
    "The old version did the same thing by hand."
   ],
   "src": [
    "Kotlin docs: Object declarations",
    "https://kotlinlang.org/docs/object-declarations.html"
   ],
   "short": "object is a singleton"
  },
  {
   "id": "kotlin/count-backwards",
   "kind": "fine",
   "when": "A countdown",
   "title": "Count backwards",
   "why": "No description was given.",
   "code": [
    ["-", "var i = 10"],
    ["-", "while (i >= 1) {"],
    ["-", "    show(i)"],
    ["-", "    i--"],
    ["-", "}"],
    ["+", "for (i in 10 downTo 1) show(i)"]
   ],
   "head": "It reads like English, and it works.",
   "told": [
    "<code>downTo</code> is an ordinary function in Kotlin. We ran it.",
    "The trap is <code>10..1</code>: that's an empty range, and the loop never runs."
   ],
   "src": [
    "Kotlin docs: Progressions",
    "https://kotlinlang.org/docs/ranges.html"
   ],
   "short": "downTo counts backwards"
  },
  {
   "id": "kotlin/return-the-result-of-if",
   "kind": "fine",
   "when": "A price tag",
   "title": "Return the result of if",
   "why": "No description was given.",
   "code": [
    [" ", "fun price(age: Int): Int {"],
    ["-", "    var p = 0"],
    ["-", "    if (age < 18) p = 5 else p = 10"],
    ["-", "    return p"],
    ["+", "    return if (age < 18) 5 else 10"],
    [" ", "}"]
   ],
   "head": "if gives back a value.",
   "told": [
    "Kotlin has no <code>?:</code> for conditions because <code>if</code> already does it. <code>when</code> and <code>try</code> can do it too."
   ],
   "src": [
    "Kotlin docs: If expression",
    "https://kotlinlang.org/docs/control-flow.html#if-expression"
   ],
   "short": "if can return a value"
  }
 ]
});
