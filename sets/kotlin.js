add({
 "id": "kotlin",
 "name": "Kotlin",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them, except the coroutine one, which comes from the Kotlin documentation.",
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
  }
 ]
});
