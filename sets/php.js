add({
 "id": "php",
 "name": "PHP",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them, except where the answer says it comes from the documentation.",
 "rounds": [
  {
   "id": "php/warn-about-links-that-aren-t-secure",
   "kind": "bad",
   "when": "A link checker",
   "title": "Warn about links that aren't secure",
   "why": "No description was given.",
   "code": [
    ["+", "if (!strpos($link, \"https://\")) {", "x"],
    [" ", "    warn(\"This link is not secure\");"],
    [" ", "}"]
   ],
   "head": "It warns about the secure ones.",
   "told": [
    "strpos tells you the position. At the very start that's 0, and 0 counts as false.",
    "We ran it with a perfectly good https link. Use <code>str_starts_with</code>, there since PHP 8."
   ],
   "src": [
    "PHP manual: strpos",
    "https://www.php.net/manual/en/function.strpos.php"
   ],
   "short": "Position zero is false"
  },
  {
   "id": "php/raise-all-prices-by-10-percent",
   "kind": "bad",
   "when": "A price list",
   "title": "Raise all prices by 10 percent",
   "why": "The & lets us change them in place.",
   "code": [
    ["+", "foreach ($prices as &$price) {", "x"],
    [" ", "    $price = $price * 1.1;"],
    [" ", "}"],
    [" ", "foreach ($prices as $price) {"],
    [" ", "    echo $price, \"\\n\";"],
    [" ", "}"]
   ],
   "head": "The last price is wrong.",
   "told": [
    "After the first loop, <code>$price</code> is still tied to the last entry. The second loop writes every price into it, one after the other.",
    "We ran it with 10, 20, 30 and got 11, 22, 22. Add <code>unset($price)</code> after the first loop."
   ],
   "src": [
    "PHP manual: foreach by reference",
    "https://www.php.net/manual/en/control-structures.foreach.php"
   ],
   "short": "The second loop overwrote it"
  },
  {
   "id": "php/compare-the-password-s-fingerprint",
   "kind": "bad",
   "when": "An old login",
   "title": "Compare the password's fingerprint",
   "why": "No description was given.",
   "code": [
    ["+", "if (md5($password) == $saved) {", "x"],
    [" ", "    login($user);"],
    [" ", "}"]
   ],
   "head": "The wrong password can get in.",
   "told": [
    "Two texts that look like numbers are compared as numbers. Some md5 results look like 0e462..., which is zero, and zero equals zero.",
    "We ran it: \"240610708\" and \"QNKCDZO\" count as the same password. Use <code>password_verify</code>, and forget md5."
   ],
   "src": [
    "PHP manual: Numeric strings",
    "https://www.php.net/manual/en/language.types.numeric-strings.php"
   ],
   "short": "Zero equals zero"
  },
  {
   "id": "php/make-sure-the-amount-was-filled-in",
   "kind": "bad",
   "when": "A stock system",
   "title": "Make sure the amount was filled in",
   "why": "No description was given.",
   "code": [
    ["+", "if (empty($_POST[\"amount\"])) {", "x"],
    [" ", "    fail(\"Please fill in the amount\");"],
    [" ", "}"],
    [" ", "setStock($item, (int) $_POST[\"amount\"]);"]
   ],
   "head": "You can never set the stock to 0.",
   "told": [
    "For empty(), the text \"0\" is empty too.",
    "We ran it. Compare with <code>\"\"</code> instead."
   ],
   "src": [
    "PHP manual: empty",
    "https://www.php.net/manual/en/function.empty.php"
   ],
   "short": "\"0\" counts as empty"
  },
  {
   "id": "php/leave-out-the-users-who-are-gone",
   "kind": "bad",
   "when": "A small API",
   "title": "Leave out the users who are gone",
   "why": "No description was given.",
   "code": [
    [" ", "$active = array_filter($users, fn($u) => $u[\"active\"]);"],
    ["+", "echo json_encode($active);", "x"]
   ],
   "head": "Some days it's a list, some days it isn't.",
   "told": [
    "array_filter keeps the old numbers. Take out the first user and it starts at 1, so JSON turns it into an object.",
    "We ran it and got <code>{\"1\": ...}</code>. Put <code>array_values</code> around it."
   ],
   "src": [
    "PHP manual: array_filter",
    "https://www.php.net/manual/en/function.array-filter.php"
   ],
   "short": "The list became an object"
  },
  {
   "id": "php/turn-the-form-into-variables",
   "kind": "bad",
   "when": "A signup form",
   "title": "Turn the form into variables",
   "why": "Saves twenty lines.",
   "code": [
    [" ", "$isAdmin = false;"],
    ["+", "extract($_POST);", "x"],
    [" ", "createUser($name, $email, $isAdmin);"]
   ],
   "head": "Anyone can sign up as admin.",
   "told": [
    "extract makes a variable out of everything that was sent. Add a field called isAdmin to the form, and it replaces yours.",
    "We ran it. Read the fields you want by name."
   ],
   "src": [
    "PHP manual: extract",
    "https://www.php.net/manual/en/function.extract.php"
   ],
   "short": "The form chose its own rights"
  },
  {
   "id": "php/save-the-settings-the-page-sends-us",
   "kind": "bad",
   "when": "A settings page",
   "title": "Save the settings the page sends us",
   "why": "No description was given.",
   "code": [
    [" ", "$settings = json_decode($body, true);"],
    ["+", "save($user, $settings ?? []);", "x"]
   ],
   "head": "One broken request wipes everything.",
   "told": [
    "When the text isn't valid JSON, json_decode says nothing and gives back null. Then you save an empty list.",
    "We ran it with a cut off request. Pass <code>JSON_THROW_ON_ERROR</code> and it will speak up."
   ],
   "src": [
    "PHP manual: json_decode",
    "https://www.php.net/manual/en/function.json-decode.php"
   ],
   "short": "Saved nothing over everything"
  },
  {
   "id": "php/read-the-date-from-the-form",
   "kind": "bad",
   "when": "A travel site",
   "title": "Read the date from the form",
   "why": "The form says day/month/year.",
   "code": [
    ["+", "$start = strtotime($_POST[\"start\"]);", "x"],
    [" ", "echo date(\"j F Y\", $start);"]
   ],
   "head": "3 April becomes 4 March.",
   "told": [
    "With slashes, PHP reads the American way: month first.",
    "We ran it with 03/04/2026. With 25/12/2026 you get false, which prints as 1 January 1970. Use <code>DateTime::createFromFormat(\"d/m/Y\", ...)</code>."
   ],
   "src": [
    "PHP manual: Date formats",
    "https://www.php.net/manual/en/datetime.formats.php"
   ],
   "short": "Month and day swapped"
  },
  {
   "id": "php/join-the-saved-cart-with-the-new-one",
   "kind": "bad",
   "when": "A shopping cart",
   "title": "Join the saved cart with the new one",
   "why": "No description was given.",
   "code": [
    [" ", "$saved = [\"tea\", \"milk\"];"],
    [" ", "$new = [\"bread\", \"butter\"];"],
    ["+", "$cart = $saved + $new;", "x"]
   ],
   "head": "Bread and butter are gone.",
   "told": [
    "<code>+</code> joins by key. Both lists have a 0 and a 1, and the left one wins.",
    "We ran it. For lists, use <code>array_merge</code> or <code>[...$saved, ...$new]</code>."
   ],
   "src": [
    "PHP manual: Array operators",
    "https://www.php.net/manual/en/language.operators.array.php"
   ],
   "short": "Plus kept only the left"
  },
  {
   "id": "php/make-a-secret-link-for-the-email",
   "kind": "bad",
   "when": "A password reset",
   "title": "Make a secret link for the email",
   "why": "Nobody can guess an md5.",
   "code": [
    ["+", "$token = md5(time());", "x"],
    [" ", "mailTo($user, \"https://example.com/reset?token=\" . $token);"]
   ],
   "head": "Anybody can guess this one.",
   "told": [
    "The time is no secret. An attacker asks for a reset and tries the last few seconds.",
    "We ran it: 60 tries were enough for a minute. Use <code>bin2hex(random_bytes(32))</code>."
   ],
   "src": [
    "PHP manual: random_bytes",
    "https://www.php.net/manual/en/function.random-bytes.php"
   ],
   "short": "The clock isn't a secret"
  },
  {
   "id": "php/show-the-names-in-order",
   "kind": "bad",
   "when": "A guest list",
   "title": "Show the names in order",
   "why": "No description was given.",
   "code": [
    ["+", "$sorted = sort($names);", "x"],
    [" ", "foreach ($sorted as $name) {"],
    [" ", "    echo $name, \"\\n\";"],
    [" ", "}"]
   ],
   "head": "The page is empty.",
   "told": [
    "sort changes the list you give it, and gives back true. Not a sorted copy.",
    "We ran it: a warning in the log, no names. Call <code>sort($names)</code>, then go through <code>$names</code>."
   ],
   "src": [
    "PHP manual: sort",
    "https://www.php.net/manual/en/function.sort.php"
   ],
   "short": "Sorted into true"
  },
  {
   "id": "php/check-that-the-file-has-a-phone-column",
   "kind": "bad",
   "when": "An import",
   "title": "Check that the file has a phone column",
   "why": "No description was given.",
   "code": [
    [" ", "$row = [\"name\" => \"Ada\", \"phone\" => null];"],
    ["+", "if (!isset($row[\"phone\"])) {", "x"],
    [" ", "    fail(\"The phone column is missing\");"],
    [" ", "}"]
   ],
   "head": "The column is there. It's only empty.",
   "told": [
    "isset also says no when the value is null.",
    "We ran it. <code>array_key_exists(\"phone\", $row)</code> asks the right question."
   ],
   "src": [
    "PHP manual: isset",
    "https://www.php.net/manual/en/function.isset.php"
   ],
   "short": "null isn't set"
  },
  {
   "id": "php/remove-the-closing-tag-at-the-end-of-the-file",
   "kind": "fine",
   "when": "A template",
   "title": "Remove the closing tag at the end of the file",
   "why": "No description was given.",
   "code": [
    [" ", "function price($cents) {"],
    [" ", "    return number_format($cents / 100, 2);"],
    [" ", "}"],
    ["-", "?>"]
   ],
   "head": "It's even recommended.",
   "told": [
    "A blank line after the closing tag is sent to the browser, and then you can't set cookies any more. Leave the tag out, and that can't happen.",
    "We ran a file without it."
   ],
   "src": [
    "PHP manual: PHP tags",
    "https://www.php.net/manual/en/language.basic-syntax.phptags.php"
   ],
   "short": "No closing tag needed"
  },
  {
   "id": "php/shorten-the-address-check",
   "kind": "fine",
   "when": "A delivery page",
   "title": "Shorten the address check",
   "why": "No description was given.",
   "code": [
    ["-", "$city = null;"],
    ["-", "if ($user !== null && $user->address !== null) {"],
    ["-", "    $city = $user->address->city;"],
    ["-", "}"],
    ["+", "$city = $user?->address?->city;"]
   ],
   "head": "Stops at the first null.",
   "told": [
    "You get null and no error, exactly like before. We ran it without a user and without an address.",
    "PHP has had this since version 8."
   ],
   "src": [
    "PHP manual: Nullsafe operator",
    "https://www.php.net/manual/en/language.oop5.basic.php#language.oop5.basic.nullsafe"
   ],
   "short": "?-> handles null"
  },
  {
   "id": "php/read-a-field-that-may-not-be-there",
   "kind": "fine",
   "when": "A search page",
   "title": "Read a field that may not be there",
   "why": "No description was given.",
   "code": [
    ["-", "$page = isset($_GET[\"page\"]) ? $_GET[\"page\"] : 1;"],
    ["+", "$page = $_GET[\"page\"] ?? 1;"]
   ],
   "head": "No warning, promise.",
   "told": [
    "<code>??</code> checks if it exists first, just like isset did. We ran it without the field."
   ],
   "src": [
    "PHP manual: Null coalescing operator",
    "https://www.php.net/manual/en/language.operators.comparison.php#language.operators.comparison.coalesce"
   ],
   "short": "?? is quiet about missing keys"
  },
  {
   "id": "php/add-a-number-and-a-text",
   "kind": "fine",
   "when": "A calculator",
   "title": "Add a number and a text",
   "why": "It comes from a form, so it's text.",
   "code": [
    [" ", "$quantity = \"10\";"],
    ["+", "$total = $quantity + 5;"]
   ],
   "head": "15, as you'd hope.",
   "told": [
    "With <code>+</code>, PHP turns a numeric text into a number. Joining texts is done with a dot, so the two can't get mixed up like in JavaScript.",
    "We ran it. \"10 apples\" gives 15 and a warning, \"apples\" throws an error."
   ],
   "src": [
    "PHP manual: Numeric strings",
    "https://www.php.net/manual/en/language.types.numeric-strings.php"
   ],
   "short": "\"10\" + 5 is 15"
  },
  {
   "id": "php/add-a-gift-without-touching-the-real-cart",
   "kind": "fine",
   "when": "A cart preview",
   "title": "Add a gift, without touching the real cart",
   "why": "No description was given.",
   "code": [
    ["+", "$preview = $cart;"],
    ["+", "$preview[] = \"Free sticker\";"],
    [" ", "show($preview);"],
    [" ", "checkout($cart);"]
   ],
   "head": "In PHP, that's a copy.",
   "told": [
    "Arrays are copied when you assign them. Only objects are shared.",
    "We ran it: the sticker was in the preview and not in the cart. Coming from JavaScript, you'd have rejected this."
   ],
   "src": [
    "PHP manual: Arrays",
    "https://www.php.net/manual/en/language.types.array.php"
   ],
   "short": "Arrays really are copied"
  },
  {
   "id": "php/replace-the-switch",
   "kind": "fine",
   "when": "A traffic light",
   "title": "Replace the switch",
   "why": "No description was given.",
   "code": [
    ["-", "switch ($color) {"],
    ["-", "    case \"red\":   $text = \"Stop\"; break;"],
    ["-", "    case \"green\": $text = \"Go\";   break;"],
    ["-", "}"],
    ["+", "$text = match ($color) {"],
    ["+", "    \"red\"   => \"Stop\","],
    ["+", "    \"green\" => \"Go\","],
    ["+", "};"]
   ],
   "head": "match needs no break.",
   "told": [
    "Only one line runs, and it compares strictly. We ran it for both colours.",
    "Yellow now throws an error instead of quietly doing nothing. That's usually what you want."
   ],
   "src": [
    "PHP manual: match",
    "https://www.php.net/manual/en/control-structures.match.php"
   ],
   "short": "match does one thing"
  },
  {
   "id": "php/swap-the-two-players",
   "kind": "fine",
   "when": "A game",
   "title": "Swap the two players",
   "why": "No description was given.",
   "code": [
    ["-", "$old = $first;"],
    ["-", "$first = $second;"],
    ["-", "$second = $old;"],
    ["+", "[$first, $second] = [$second, $first];"]
   ],
   "head": "Both at once.",
   "told": [
    "The right side is built first, from the old values. We ran it."
   ],
   "src": [
    "PHP manual: Array unpacking",
    "https://www.php.net/manual/en/language.types.array.php#language.types.array.syntax.destructuring"
   ],
   "short": "Swapping in one line works"
  },
  {
   "id": "php/sort-with-a-spaceship",
   "kind": "fine",
   "when": "A high score table",
   "title": "Sort with a spaceship",
   "why": "No description was given.",
   "code": [
    ["-", "usort($players, function ($a, $b) {"],
    ["-", "    if ($a[\"score\"] == $b[\"score\"]) return 0;"],
    ["-", "    return $a[\"score\"] < $b[\"score\"] ? 1 : -1;"],
    ["-", "});"],
    ["+", "usort($players, fn($a, $b) => $b[\"score\"] <=> $a[\"score\"]);"]
   ],
   "head": "b before a, on purpose.",
   "told": [
    "<code>&lt;=></code> gives −1, 0 or 1. Starting with b puts the highest first, like the old one did.",
    "We ran both, and got the same order."
   ],
   "src": [
    "PHP manual: Comparison operators",
    "https://www.php.net/manual/en/language.operators.comparison.php"
   ],
   "short": "The spaceship sorts"
  }
 ]
});
