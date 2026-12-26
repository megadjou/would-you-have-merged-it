add({
 "id": "js",
 "name": "JavaScript",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them.",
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
  }
 ]
});
