add({
 "id": "swift",
 "name": "Swift",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them, except the label one, which comes from Apple's documentation.",
 "rounds": [
  {
   "id": "swift/show-the-date",
   "kind": "bad",
   "when": "A calendar app",
   "title": "Show the date",
   "why": "Year, month, day.",
   "code": [
    [" ", "let f = DateFormatter()"],
    ["+", "f.dateFormat = \"YYYY-MM-dd\"", "x"],
    [" ", "label.text = f.string(from: Date())"]
   ],
   "head": "For a few days each winter, it's next year.",
   "told": [
    "Capital <code>YYYY</code> means the year this week belongs to. It's the same as the normal year, except around New Year.",
    "With US settings, 27 December 2026 came out as 2027-12-27. It passes every test you write in June. Use small <code>yyyy</code>."
   ],
   "src": [
    "Unicode: Date format patterns",
    "https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table"
   ],
   "short": "Jumped to next year early"
  },
  {
   "id": "swift/add-the-free-gift-to-a-copy",
   "kind": "fine",
   "when": "A shopping cart",
   "title": "Add the free gift to a copy",
   "why": "The customer's own cart must stay as it is.",
   "code": [
    [" ", "struct Cart { var items: [Item] }"],
    [" ", ""],
    [" ", "func withGift(_ cart: Cart) -> Cart {"],
    ["+", "    var copy = cart"],
    ["+", "    copy.items.append(gift)"],
    ["+", "    return copy"],
    [" ", "}"]
   ],
   "head": "It really is a copy.",
   "told": [
    "A struct is copied when you assign it, and so is the array inside. The original doesn't change.",
    "We checked: 1 item in the first, 2 in the copy. If Cart were a class, you'd have changed both."
   ],
   "src": [
    "The Swift book: Structures and classes",
    "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/classesandstructures/"
   ],
   "short": "Structs really copy"
  },
  {
   "id": "swift/refresh-every-ten-seconds",
   "kind": "bad",
   "when": "A news screen",
   "title": "Refresh every ten seconds",
   "why": "The timer stops when the screen goes away.",
   "code": [
    [" ", "class NewsScreen: UIViewController {"],
    [" ", "    var timer: Timer?"],
    [" ", ""],
    [" ", "    func start() {"],
    [" ", "        timer = Timer.scheduledTimer("],
    [" ", "            withTimeInterval: 10, repeats: true) { _ in"],
    ["+", "            self.refresh()", "x"],
    [" ", "        }"],
    [" ", "    }"],
    [" ", "    deinit { timer?.invalidate() }", "x2"],
    [" ", "}"]
   ],
   "head": "The screen never goes away.",
   "told": [
    "The timer holds on to the screen, so <code>deinit</code> is never called. And <code>deinit</code> was the only thing stopping the timer.",
    "We ran it, and the object was never freed. With <code>[weak self]</code> it was freed at once."
   ],
   "src": [
    "The Swift book: Strong reference cycles for closures",
    "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/automaticreferencecounting/"
   ],
   "short": "The screen was never freed",
   "near": "Good eye: that line never runs. The reason is inside the timer."
  },
  {
   "id": "swift/unlock-right-after-locking",
   "kind": "fine",
   "when": "A log file",
   "title": "Unlock right after locking",
   "why": "Then I can't forget it.",
   "code": [
    [" ", "func write(_ line: String) {"],
    [" ", "    lock.lock()"],
    ["+", "    defer { lock.unlock() }"],
    [" ", "    lines.append(line)"],
    ["-", "    lock.unlock()"],
    [" ", "}"]
   ],
   "head": "It doesn't unlock yet.",
   "told": [
    "<code>defer</code> means \"do this on the way out\". It runs after everything else, even if you return early.",
    "We logged the order: first the work, then the unlock."
   ],
   "src": [
    "The Swift book: Deferred actions",
    "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/controlflow/"
   ],
   "short": "defer runs at the end"
  },
  {
   "id": "swift/show-the-temperature-when-it-arrives",
   "kind": "bad",
   "when": "A weather app",
   "title": "Show the temperature when it arrives",
   "why": "Load it, then put it on the label.",
   "code": [
    [" ", "URLSession.shared.dataTask(with: url) { data, _, _ in"],
    [" ", "    let t = parse(data)"],
    ["+", "    self.label.text = \"\\(t)°\"", "x"],
    [" ", "}.resume()"]
   ],
   "head": "Sometimes it shows late, sometimes it crashes.",
   "told": [
    "The answer arrives on a background thread, and the screen may only be changed from the main one.",
    "It often looks fine on your phone. Wrap it in <code>DispatchQueue.main.async</code>, or use <code>@MainActor</code>."
   ],
   "src": [
    "Apple: Main Thread Checker",
    "https://developer.apple.com/documentation/xcode/diagnosing-memory-thread-and-crash-issues-early"
   ],
   "short": "Changed the screen from the wrong thread"
  }
 ]
});
