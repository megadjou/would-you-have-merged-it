add({
 "id": "rust",
 "name": "Rust",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them.",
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
  }
 ]
});
