add({
 "id": "rust",
 "name": "Rust",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them, except where the answer says it comes from the documentation.",
 "rounds": [
  {
   "id": "rust/work-out-what-s-left-in-stock",
   "kind": "bad",
   "when": "A warehouse",
   "title": "Work out what's left in stock",
   "why": "Both are u32, because stock can't be negative.",
   "code": [
    [" ", "fn left(stock: u32, ordered: u32) -> u32 {"],
    ["+", "    stock - ordered", "x"],
    [" ", "}"]
   ],
   "head": "Order 5 with 2 in stock, and you have 4,294,967,293 left.",
   "told": [
    "In a debug build this panics. In a release build it wraps around in silence, unless you turn checks on.",
    "So it crashes on your machine and lies in production. Use <code>checked_sub</code> or <code>saturating_sub</code>."
   ],
   "src": [
    "The Rust Book: Integer overflow",
    "https://doc.rust-lang.org/book/ch03-02-data-types.html#integer-overflow"
   ],
   "short": "Four billion items in stock"
  },
  {
   "id": "rust/reuse-the-name-input",
   "kind": "fine",
   "when": "A command line tool",
   "title": "Reuse the name input",
   "why": "Trim it, then turn it into a number.",
   "code": [
    [" ", "let input = read_line()?;"],
    ["+", "let input = input.trim();"],
    ["+", "let input: i32 = input.parse().unwrap_or(0);"]
   ],
   "head": "Normal Rust.",
   "told": [
    "This is called shadowing. Each line makes a new variable with the same name, and it can even have a different type.",
    "It keeps you from using the old, untrimmed one by mistake."
   ],
   "src": [
    "The Rust Book: Shadowing",
    "https://doc.rust-lang.org/book/ch03-01-variables-and-mutability.html#shadowing"
   ],
   "short": "Shadowing is normal"
  },
  {
   "id": "rust/send-an-email-to-every-subscriber",
   "kind": "bad",
   "when": "A newsletter",
   "title": "Send an email to every subscriber",
   "why": "The compiler gave a warning about an unused value, so I assigned it to _.",
   "code": [
    ["+", "let _ = subscribers"],
    ["+", "    .iter()"],
    ["+", "    .map(|s| send_email(s));", "x"]
   ],
   "head": "Nobody gets an email.",
   "told": [
    "<code>map</code> is lazy. It does nothing until somebody asks for the results, and nobody does.",
    "The compiler tried to tell you, and <code>let _ =</code> told it to be quiet. We ran it: nothing was sent. Use a <code>for</code> loop."
   ],
   "src": [
    "Rust docs: Iterator, Laziness",
    "https://doc.rust-lang.org/std/iter/index.html#laziness"
   ],
   "short": "Sent nothing at all"
  },
  {
   "id": "rust/get-the-result-out-of-the-loop",
   "kind": "fine",
   "when": "A connection helper",
   "title": "Get the result out of the loop",
   "why": "Try until it works, then keep the connection.",
   "code": [
    ["+", "let conn = loop {"],
    ["+", "    match connect() {"],
    ["+", "        Ok(c) => break c,"],
    ["+", "        Err(_) => sleep(ONE_SECOND),"],
    ["+", "    }"],
    ["+", "};"]
   ],
   "head": "Yes, break can return a value.",
   "told": [
    "A <code>loop</code> is an expression in Rust, and <code>break c</code> hands back <code>c</code>.",
    "Fair question for a review: should it try forever? But as code, it's right."
   ],
   "src": [
    "The Rust Book: Returning values from loops",
    "https://doc.rust-lang.org/book/ch03-05-control-flow.html#returning-values-from-loops"
   ],
   "short": "break can return a value"
  },
  {
   "id": "rust/show-the-first-three-letters-as-an-avatar",
   "kind": "bad",
   "when": "A chat app",
   "title": "Show the first three letters as an avatar",
   "why": "Take a slice of the name.",
   "code": [
    [" ", "fn avatar(name: &str) -> &str {"],
    ["+", "    &name[0..3]", "x"],
    [" ", "}"]
   ],
   "head": "It crashes when Zoë signs up.",
   "told": [
    "The numbers count bytes, not letters. The ë takes two, so the cut lands in the middle of it and Rust panics.",
    "We ran it with \"Zoë!\" and it did. Short names crash as well. Use <code>name.chars().take(3)</code>."
   ],
   "src": [
    "The Rust Book: Slicing strings",
    "https://doc.rust-lang.org/book/ch08-02-strings.html#slicing-strings"
   ],
   "short": "Crashed on Zoë"
  },
  {
   "id": "rust/read-the-age-from-the-form",
   "kind": "bad",
   "when": "A web form",
   "title": "Read the age from the form",
   "why": "No description was given.",
   "code": [
    [" ", "fn age(text: &str) -> u32 {"],
    ["+", "    text.trim().parse().unwrap()", "x"],
    [" ", "}"]
   ],
   "head": "Someone types \"12a\", and the program stops.",
   "told": [
    "<code>unwrap</code> means \"I'm sure this works\". With text from people, you never are.",
    "We ran it with \"12a\" and it panicked. Return a <code>Result</code> and let the caller decide."
   ],
   "src": [
    "The Rust Book: To panic or not",
    "https://doc.rust-lang.org/book/ch09-03-to-panic-or-not-to-panic.html"
   ],
   "short": "Panicked on a typo"
  },
  {
   "id": "rust/store-the-value-in-one-byte",
   "kind": "bad",
   "when": "A sensor",
   "title": "Store the value in one byte",
   "why": "It's a small number anyway.",
   "code": [
    [" ", "fn pack(value: u32) -> u8 {"],
    ["+", "    value as u8", "x"],
    [" ", "}"]
   ],
   "head": "300 becomes 44.",
   "told": [
    "<code>as</code> cuts off what doesn't fit, without a warning.",
    "We ran it. Use <code>u8::try_from(value)</code>, which tells you when it doesn't fit."
   ],
   "src": [
    "Rust reference: Numeric casts",
    "https://doc.rust-lang.org/reference/expressions/operator-expr.html#numeric-cast"
   ],
   "short": "Cut the number short"
  },
  {
   "id": "rust/print-all-the-songs",
   "kind": "bad",
   "when": "A playlist",
   "title": "Print all the songs",
   "why": "The last index is the length minus one.",
   "code": [
    ["+", "for i in 0..songs.len() - 1 {", "x"],
    [" ", "    println!(\"{}\", songs[i]);"],
    [" ", "}"]
   ],
   "head": "The last song is missing.",
   "told": [
    "<code>0..n</code> already stops before n, so this takes one away twice. We ran it with three songs and saw two.",
    "With an empty list it's worse, because 0 minus 1 doesn't fit in a usize. Just write <code>for song in &songs</code>."
   ],
   "src": [
    "Rust docs: Range",
    "https://doc.rust-lang.org/std/ops/struct.Range.html"
   ],
   "short": "The last song was missing"
  },
  {
   "id": "rust/show-the-dishes-in-the-order-they-were-added",
   "kind": "bad",
   "when": "A restaurant menu",
   "title": "Show the dishes in the order they were added",
   "why": "No description was given.",
   "code": [
    [" ", "let mut menu = HashMap::new();"],
    [" ", "menu.insert(\"Soup\", 5);"],
    [" ", "menu.insert(\"Fish\", 12);"],
    [" ", ""],
    ["+", "for (dish, price) in &menu {", "x"],
    ["+", "    println!(\"{dish}: {price}\");"],
    ["+", "}"]
   ],
   "head": "A different order each time you start it.",
   "told": [
    "A HashMap doesn't remember any order, and Rust mixes it differently on every run, on purpose.",
    "Use a <code>Vec</code> of pairs, or a <code>BTreeMap</code> if alphabetical is fine."
   ],
   "src": [
    "Rust docs: HashMap",
    "https://doc.rust-lang.org/std/collections/struct.HashMap.html"
   ],
   "short": "The menu kept changing"
  },
  {
   "id": "rust/ask-before-deleting",
   "kind": "bad",
   "when": "A setup script",
   "title": "Ask before deleting",
   "why": "No description was given.",
   "code": [
    [" ", "let mut answer = String::new();"],
    [" ", "io::stdin().read_line(&mut answer)?;"],
    ["+", "if answer == \"yes\" {", "x"],
    [" ", "    delete_all();"],
    [" ", "}"]
   ],
   "head": "You type yes, and nothing happens.",
   "told": [
    "<code>read_line</code> keeps the line break, so the answer is \"yes\" plus Enter.",
    "We compared them, and it said false. Use <code>answer.trim()</code>."
   ],
   "src": [
    "Rust docs: Stdin::read_line",
    "https://doc.rust-lang.org/std/io/struct.Stdin.html#method.read_line"
   ],
   "short": "yes wasn't yes"
  },
  {
   "id": "rust/check-that-the-amount-is-exactly-right",
   "kind": "bad",
   "when": "A cash register",
   "title": "Check that the amount is exactly right",
   "why": "No description was given.",
   "code": [
    [" ", "let total = 0.1 + 0.2;"],
    ["+", "if total == 0.3 {", "x"],
    [" ", "    open_drawer();"],
    [" ", "}"]
   ],
   "head": "The drawer stays shut.",
   "told": [
    "0.1 + 0.2 is 0.30000000000000004. It's the same in nearly every language, and Rust is no exception. We ran it.",
    "Count cents in whole numbers."
   ],
   "src": [
    "Rust docs: f64",
    "https://doc.rust-lang.org/std/primitive.f64.html"
   ],
   "short": "0.1 + 0.2 isn't 0.3"
  },
  {
   "id": "rust/remove-the-finished-tasks",
   "kind": "bad",
   "when": "A task list",
   "title": "Remove the finished tasks",
   "why": "No description was given.",
   "code": [
    ["+", "for i in 0..tasks.len() {", "x2"],
    ["+", "    if tasks[i].done {"],
    ["+", "        tasks.remove(i);", "x"],
    ["+", "    }"],
    ["+", "}"]
   ],
   "head": "It panics.",
   "told": [
    "The end of the loop was fixed at the start, but the list gets shorter. Soon <code>i</code> points past the end.",
    "We ran it and it did. Use <code>tasks.retain(|t| !t.done)</code>."
   ],
   "src": [
    "Rust docs: Vec::retain",
    "https://doc.rust-lang.org/std/vec/struct.Vec.html#method.retain"
   ],
   "short": "Walked off the end",
   "near": "Yes. The loop still believes the old length."
  },
  {
   "id": "rust/update-the-player-and-print-the-score",
   "kind": "bad",
   "when": "A game",
   "title": "Update the player and print the score",
   "why": "No description was given.",
   "code": [
    [" ", "let player = RefCell::new(Player::new());"],
    [" ", ""],
    [" ", "let mut p = player.borrow_mut();"],
    [" ", "p.score += 10;"],
    ["+", "println!(\"{}\", player.borrow().score);", "x"]
   ],
   "head": "It compiles, then panics.",
   "told": [
    "RefCell moves the borrowing rules from compile time to run time. <code>p</code> still holds it for writing, so nobody else may read.",
    "We ran it. Print <code>p.score</code>, or let <code>p</code> go first."
   ],
   "src": [
    "The Rust Book: RefCell",
    "https://doc.rust-lang.org/book/ch15-05-interior-mutability.html"
   ],
   "short": "Borrowed twice"
  },
  {
   "id": "rust/write-the-report-then-exit-with-a-success-code",
   "kind": "bad",
   "when": "A report tool",
   "title": "Write the report, then exit with a success code",
   "why": "No description was given.",
   "code": [
    [" ", "let mut out = BufWriter::new(File::create(\"report.txt\")?);"],
    [" ", "writeln!(out, \"{report}\")?;"],
    ["+", "std::process::exit(0);", "x"]
   ],
   "head": "The file is empty.",
   "told": [
    "The writer collects text in memory and writes it when it's dropped. <code>exit</code> leaves at once and drops nothing.",
    "We ran it: 0 bytes. Call <code>out.flush()?</code> first, or just return from main."
   ],
   "src": [
    "Rust docs: process::exit",
    "https://doc.rust-lang.org/std/process/fn.exit.html"
   ],
   "short": "An empty report"
  },
  {
   "id": "rust/replace-the-match-with-a-question-mark",
   "kind": "fine",
   "when": "A config reader",
   "title": "Replace the match with a question mark",
   "why": "No description was given.",
   "code": [
    ["-", "let text = match fs::read_to_string(path) {"],
    ["-", "    Ok(t) => t,"],
    ["-", "    Err(e) => return Err(e),"],
    ["-", "};"],
    ["+", "let text = fs::read_to_string(path)?;"]
   ],
   "head": "That's all it needs.",
   "told": [
    "The question mark does exactly that: carry on with the value, or return the error.",
    "It can also convert the error into your own type on the way."
   ],
   "src": [
    "The Rust Book: The ? operator",
    "https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html"
   ],
   "short": "? returns the error"
  },
  {
   "id": "rust/remove-the-return-and-the-semicolon",
   "kind": "fine",
   "when": "A price calculator",
   "title": "Remove the return and the semicolon",
   "why": "No description was given.",
   "code": [
    [" ", "fn total(price: i32, count: i32) -> i32 {"],
    ["-", "    return price * count;"],
    ["+", "    price * count"],
    [" ", "}"]
   ],
   "head": "The last line is the answer.",
   "told": [
    "Without a semicolon, the last expression is what the function returns.",
    "Put the semicolon back without the return, and it stops compiling. So you can't get it wrong quietly."
   ],
   "src": [
    "The Rust Book: Functions with return values",
    "https://doc.rust-lang.org/book/ch03-03-how-functions-work.html"
   ],
   "short": "No return needed"
  },
  {
   "id": "rust/remove-the-check-for-an-empty-list",
   "kind": "fine",
   "when": "A sales report",
   "title": "Remove the check for an empty list",
   "why": "No description was given.",
   "code": [
    ["-", "if sales.is_empty() {"],
    ["-", "    return 0;"],
    ["-", "}"],
    [" ", "sales.iter().sum()"]
   ],
   "head": "The sum of nothing is 0.",
   "told": [
    "No crash and no special case. We ran it on an empty list.",
    "Careful with <code>max</code>: that one gives you an Option, because nothing has no biggest."
   ],
   "src": [
    "Rust docs: Iterator::sum",
    "https://doc.rust-lang.org/std/iter/trait.Iterator.html#method.sum"
   ],
   "short": "Summing nothing is fine"
  },
  {
   "id": "rust/drop-the-lock-before-the-slow-part",
   "kind": "fine",
   "when": "A shared counter",
   "title": "Drop the lock before the slow part",
   "why": "No description was given.",
   "code": [
    [" ", "let mut count = counter.lock().unwrap();"],
    [" ", "*count += 1;"],
    ["+", "drop(count);"],
    [" ", "send_report();"]
   ],
   "head": "Good thinking.",
   "told": [
    "The lock is released when <code>count</code> goes away. Dropping it by hand lets other threads in while the report is being sent.",
    "Nothing is deleted. The number stays where it is."
   ],
   "src": [
    "Rust docs: Mutex",
    "https://doc.rust-lang.org/std/sync/struct.Mutex.html"
   ],
   "short": "drop releases the lock"
  },
  {
   "id": "rust/take-all-the-messages-out-at-once",
   "kind": "fine",
   "when": "A message queue",
   "title": "Take all the messages out at once",
   "why": "No description was given.",
   "code": [
    [" ", "fn take_all(&mut self) -> Vec<Message> {"],
    ["-", "    let all = self.messages.clone();"],
    ["-", "    self.messages.clear();"],
    ["-", "    all"],
    ["+", "    std::mem::take(&mut self.messages)"],
    [" ", "}"]
   ],
   "head": "Same result, no copying.",
   "told": [
    "It hands you the list and leaves an empty one in its place. We checked both.",
    "The old version copied every message, only to throw the originals away."
   ],
   "src": [
    "Rust docs: mem::take",
    "https://doc.rust-lang.org/std/mem/fn.take.html"
   ],
   "short": "take leaves an empty list"
  },
  {
   "id": "rust/use-if-to-pick-the-value",
   "kind": "fine",
   "when": "A ticket shop",
   "title": "Use if to pick the value",
   "why": "No description was given.",
   "code": [
    ["-", "let price;"],
    ["-", "if age < 18 {"],
    ["-", "    price = 5;"],
    ["-", "} else {"],
    ["-", "    price = 10;"],
    ["-", "}"],
    ["+", "let price = if age < 18 { 5 } else { 10 };"]
   ],
   "head": "if gives back a value.",
   "told": [
    "Rust has no <code>?:</code> because it doesn't need one. Both sides must have the same type, or it won't compile."
   ],
   "src": [
    "The Rust Book: if in a let statement",
    "https://doc.rust-lang.org/book/ch03-05-control-flow.html#using-if-in-a-let-statement"
   ],
   "short": "if can return a value"
  }
 ]
});
