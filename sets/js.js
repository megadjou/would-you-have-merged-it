add({
 "id": "js",
 "name": "JavaScript",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them, except where the answer says it comes from the documentation.",
 "rounds": [
  {
   "id": "js/show-the-cheapest-product-first",
   "kind": "bad",
   "when": "A web shop",
   "title": "Show the cheapest product first",
   "why": "Sort the prices, take the first one.",
   "code": [
    [" ", "const prices = products.map(p => p.price);"],
    ["+", "prices.sort();", "x"],
    ["+", "const cheapest = prices[0];"]
   ],
   "head": "100 is cheaper than 20 now.",
   "told": [
    "Without a compare function, sort turns everything into text. We sorted [5, 100, 20] and got [100, 20, 5].",
    "It works while all your prices have the same number of digits. That's why it passes the tests. You need <code>sort((a, b) => a - b)</code>."
   ],
   "src": [
    "MDN: Array.prototype.sort()",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort"
   ],
   "short": "Sorted prices like words"
  },
  {
   "id": "js/check-for-missing-values-with",
   "kind": "fine",
   "when": "A form",
   "title": "Check for missing values with ==",
   "why": "Catches both null and undefined.",
   "code": [
    ["-", "if (value === null || value === undefined) {"],
    ["+", "if (value == null) {"],
    [" ", "    showError(\"Please fill this in\");"],
    [" ", "}"]
   ],
   "head": "The one good use of ==.",
   "told": [
    "It's true for null and undefined and nothing else. We also tried 0, an empty string and false: all three get through.",
    "Many strict teams allow exactly this one exception."
   ],
   "src": [
    "MDN: Equality (==)",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Equality"
   ],
   "short": "== null is fine"
  },
  {
   "id": "js/upload-all-photos-then-say-we-re-done",
   "kind": "bad",
   "when": "A photo uploader",
   "title": "Upload all photos, then say we're done",
   "why": "Wait for each upload before showing the message.",
   "code": [
    ["+", "photos.forEach(async photo => {", "x"],
    ["+", "    await upload(photo);", "x2"],
    ["+", "});"],
    ["+", "showMessage(\"All photos uploaded\");"]
   ],
   "head": "It says \"done\" before anything is uploaded.",
   "told": [
    "forEach ignores the promises it gets back. It starts all the uploads and moves on at once.",
    "We ran it, and \"done\" was printed first. If an upload fails, nothing catches it either. Use <code>for...of</code> or <code>Promise.all</code>."
   ],
   "src": [
    "MDN: Array.prototype.forEach()",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach"
   ],
   "short": "Said done before it was",
   "near": "That await works. The trouble is that nobody waits for it."
  },
  {
   "id": "js/set-a-default-volume",
   "kind": "bad",
   "when": "A music player",
   "title": "Set a default volume",
   "why": "If the user hasn't chosen one, use 50.",
   "code": [
    [" ", "function start(settings) {"],
    ["+", "    const volume = settings.volume || 50;", "x"],
    [" ", "    player.setVolume(volume);"],
    [" ", "}"]
   ],
   "head": "You can't mute it.",
   "told": [
    "0 counts as \"nothing\" for <code>||</code>, so a user who chose silence gets 50.",
    "<code>settings.volume ?? 50</code> only steps in for null and undefined."
   ],
   "src": [
    "MDN: Nullish coalescing (??)",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing"
   ],
   "short": "Zero became 50"
  },
  {
   "id": "js/empty-the-cart-after-checkout",
   "kind": "fine",
   "when": "A shopping cart",
   "title": "Empty the cart after checkout",
   "why": "Other parts of the page hold the same array, so I empty it instead of replacing it.",
   "code": [
    [" ", "const cart = [];"],
    [" ", ""],
    [" ", "function checkout() {"],
    [" ", "    pay(cart);"],
    ["+", "    cart.length = 0;"],
    [" ", "}"]
   ],
   "head": "Strange, but correct.",
   "told": [
    "In JavaScript you can set an array's length, and everything past it is gone. <code>const</code> only stops you replacing the array, not changing it.",
    "We checked: everyone holding the same array sees it empty."
   ],
   "src": [
    "MDN: Array length",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length"
   ],
   "short": "Setting length to 0 empties it"
  },
  {
   "id": "js/round-prices-to-two-decimals",
   "kind": "bad",
   "when": "A checkout",
   "title": "Round prices to two decimals",
   "why": "Multiply by 100, round, divide by 100.",
   "code": [
    [" ", "function toCents(price) {"],
    ["+", "    return Math.round(price * 100) / 100;", "x"],
    [" ", "}"]
   ],
   "head": "1.005 becomes 1, not 1.01.",
   "told": [
    "1.005 can't be stored exactly. It's really a tiny bit less, so it rounds down. <code>toFixed(2)</code> gives 1.00 as well, we tried both.",
    "For money, count whole cents from the start."
   ],
   "src": [
    "MDN: Number encoding",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number"
   ],
   "short": "Lost a cent"
  },
  {
   "id": "js/check-that-we-have-a-user-before-using-it",
   "kind": "bad",
   "when": "A profile page",
   "title": "Check that we have a user before using it",
   "why": "typeof tells us if it's an object.",
   "code": [
    ["+", "if (typeof user === \"object\") {", "x"],
    [" ", "    showName(user.name);"],
    [" ", "}"]
   ],
   "head": "null says it's an object too.",
   "told": [
    "<code>typeof null</code> is \"object\". It's a mistake from 1995 that can never be fixed, because too many pages depend on it.",
    "We ran it with null and it crashed on <code>.name</code>."
   ],
   "src": [
    "MDN: typeof null",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof"
   ],
   "short": "null pretended to be an object"
  },
  {
   "id": "js/start-the-booking-on-31-january",
   "kind": "bad",
   "when": "A booking form",
   "title": "Start the booking on 31 January",
   "why": "Year, month, day.",
   "code": [
    ["+", "const start = new Date(2026, 1, 31);", "x"]
   ],
   "head": "It starts on 3 March.",
   "told": [
    "Months count from 0, so 1 is February. February has no 31st, so the date rolls over into March without a word.",
    "We ran it: Tue Mar 03 2026. Days count from 1, by the way. Just the months."
   ],
   "src": [
    "MDN: Date() constructor",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/Date"
   ],
   "short": "January became March"
  },
  {
   "id": "js/work-on-a-copy-of-the-order",
   "kind": "bad",
   "when": "An order system",
   "title": "Work on a copy of the order",
   "why": "The original must not change.",
   "code": [
    ["+", "const copy = { ...order };", "x"],
    ["+", "copy.address.city = \"Doha\";"]
   ],
   "head": "The original order moved to Doha.",
   "told": [
    "The three dots copy one level only. The address inside is still the same object in both.",
    "We checked the original afterwards, and it said Doha. <code>structuredClone(order)</code> copies everything."
   ],
   "src": [
    "MDN: Spread syntax",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax"
   ],
   "short": "Changed the original too"
  },
  {
   "id": "js/add-up-the-prices",
   "kind": "bad",
   "when": "A shopping cart",
   "title": "Add up the prices",
   "why": "Go through them and add each one.",
   "code": [
    [" ", "let total = 0;"],
    ["+", "for (const price in prices) {", "x"],
    ["+", "    total += price;"],
    ["+", "}"]
   ],
   "head": "10 + 20 is \"001\".",
   "told": [
    "<code>in</code> gives you the positions, as text: \"0\", then \"1\". You wanted <code>of</code>.",
    "0 + \"0\" + \"1\" glues them together. We ran it with [10, 20] and got the text 001."
   ],
   "src": [
    "MDN: for...in",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in"
   ],
   "short": "Added the positions"
  },
  {
   "id": "js/let-people-in-if-they-re-on-the-list",
   "kind": "bad",
   "when": "A guest list",
   "title": "Let people in if they're on the list",
   "why": "indexOf looks the name up.",
   "code": [
    ["+", "if (guests.indexOf(name)) {", "x"],
    [" ", "    letIn(name);"],
    [" ", "}"]
   ],
   "head": "It lets in strangers and stops the first guest.",
   "told": [
    "Not found gives −1, and −1 counts as true. The first guest is at position 0, and 0 counts as false.",
    "Exactly backwards at both ends. Use <code>guests.includes(name)</code>."
   ],
   "src": [
    "MDN: Array.prototype.indexOf()",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/indexOf"
   ],
   "short": "Let strangers in"
  },
  {
   "id": "js/turn-the-text-into-numbers",
   "kind": "bad",
   "when": "An import tool",
   "title": "Turn the text into numbers",
   "why": "map with parseInt, one line.",
   "code": [
    [" ", "const parts = [\"1\", \"2\", \"3\"];"],
    ["+", "const numbers = parts.map(parseInt);", "x"]
   ],
   "head": "You get 1, NaN, NaN.",
   "told": [
    "map also passes the position, and parseInt takes it as the number base. So it reads \"2\" in base 1, which doesn't exist, and \"3\" in base 2.",
    "Use <code>map(Number)</code>."
   ],
   "src": [
    "MDN: parseInt()",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt"
   ],
   "short": "Two out of three were NaN"
  },
  {
   "id": "js/make-a-full-copy-of-the-event",
   "kind": "bad",
   "when": "A calendar",
   "title": "Make a full copy of the event",
   "why": "Turn it into JSON and back.",
   "code": [
    ["+", "const copy = JSON.parse(JSON.stringify(event));", "x"],
    [" ", "showYear(copy.date.getFullYear());"]
   ],
   "head": "The date isn't a date any more.",
   "told": [
    "JSON has no dates, so it comes back as text, and <code>getFullYear</code> crashes. We ran it.",
    "Functions and undefined values disappear altogether. <code>structuredClone</code> keeps dates."
   ],
   "src": [
    "MDN: JSON.stringify()",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify"
   ],
   "short": "Turned a date into text"
  },
  {
   "id": "js/build-an-object-for-each-name",
   "kind": "bad",
   "when": "A contact list",
   "title": "Build an object for each name",
   "why": "Shorter with an arrow.",
   "code": [
    ["-", "const items = names.map(n => { return { name: n }; });"],
    ["+", "const items = names.map(n => { name: n });", "x"]
   ],
   "head": "A list full of undefined.",
   "told": [
    "After the arrow, <code>{</code> starts a block of code, not an object. <code>name:</code> becomes a label, and nothing is returned.",
    "No error at all. You need brackets around it: <code>n => ({ name: n })</code>."
   ],
   "src": [
    "MDN: Arrow functions",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions"
   ],
   "short": "Returned nothing"
  },
  {
   "id": "js/swap-two-values-without-a-helper",
   "kind": "fine",
   "when": "A sorting demo",
   "title": "Swap two values without a helper",
   "why": "No description was given.",
   "code": [
    ["-", "const tmp = a;"],
    ["-", "a = b;"],
    ["-", "b = tmp;"],
    ["+", "[a, b] = [b, a];"]
   ],
   "head": "Both change at once, correctly.",
   "told": [
    "The right side is built first, with the old values, and then handed out. We ran it.",
    "Just make sure the line before ends with a semicolon, or JavaScript reads the two as one."
   ],
   "src": [
    "MDN: Destructuring",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring"
   ],
   "short": "Swapping in one line works"
  },
  {
   "id": "js/never-send-the-password-back",
   "kind": "fine",
   "when": "A user API",
   "title": "Never send the password back",
   "why": "Take it out of the copy we send.",
   "code": [
    ["-", "delete user.password;"],
    ["-", "return user;"],
    ["+", "const { password, ...safe } = user;"],
    ["+", "return safe;"]
   ],
   "head": "Better than before.",
   "told": [
    "It puts the password in one variable and everything else in <code>safe</code>. The original user isn't touched, which <code>delete</code> did do.",
    "Someone will complain that <code>password</code> is unused. That's the point."
   ],
   "src": [
    "MDN: Rest property",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring"
   ],
   "short": "Password left out properly"
  },
  {
   "id": "js/load-both-lists-at-the-same-time",
   "kind": "fine",
   "when": "A dashboard",
   "title": "Load both lists at the same time",
   "why": "They don't depend on each other.",
   "code": [
    ["-", "const users = await getUsers();"],
    ["-", "const orders = await getOrders();"],
    ["+", "const [users, orders] = await Promise.all("],
    ["+", "    [getUsers(), getOrders()]);"]
   ],
   "head": "Faster, and in the right order.",
   "told": [
    "Both start at once, and the results come back in the order you asked, even if the second finishes first. We checked that.",
    "If one fails, the whole thing fails. Here that's fine."
   ],
   "src": [
    "MDN: Promise.all()",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all"
   ],
   "short": "Promise.all keeps the order"
  },
  {
   "id": "js/wait-for-each-payment-inside-the-loop",
   "kind": "fine",
   "when": "A payment run",
   "title": "Wait for each payment inside the loop",
   "why": "They must go out one after another.",
   "code": [
    ["+", "for (const p of payments) {"],
    ["+", "    await send(p);"],
    ["+", "}"]
   ],
   "head": "That's how you do it.",
   "told": [
    "Many linters warn about await in a loop, because it's slow. But when the order matters, slow is what you want.",
    "We ran it with a slow one first: the second waited."
   ],
   "src": [
    "MDN: for await and loops",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of"
   ],
   "short": "Waiting in a loop is fine here"
  },
  {
   "id": "js/get-the-last-message",
   "kind": "fine",
   "when": "A chat app",
   "title": "Get the last message",
   "why": "No description was given.",
   "code": [
    ["-", "const last = messages[messages.length - 1];"],
    ["+", "const last = messages.at(-1);"]
   ],
   "head": "−1 is allowed here.",
   "told": [
    "<code>at</code> counts from the end for negative numbers. On an empty list both versions give undefined.",
    "<code>messages[-1]</code> would not work. That one is always undefined."
   ],
   "src": [
    "MDN: Array.prototype.at()",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/at"
   ],
   "short": "at(-1) is the last one"
  },
  {
   "id": "js/turn-the-value-into-true-or-false",
   "kind": "fine",
   "when": "A settings page",
   "title": "Turn the value into true or false",
   "why": "No description was given.",
   "code": [
    ["-", "const hasName = name ? true : false;"],
    ["+", "const hasName = !!name;"]
   ],
   "head": "Two exclamation marks, no typo.",
   "told": [
    "The first turns it into the opposite boolean, and the second turns it back. Empty text becomes false, and \"a\" becomes true.",
    "<code>Boolean(name)</code> says the same thing more politely."
   ],
   "src": [
    "MDN: Logical NOT",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_NOT"
   ],
   "short": "!! is on purpose"
  }
 ]
});
