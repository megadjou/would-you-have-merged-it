add({
 "id": "swift",
 "name": "Swift",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them, except where the answer says it comes from the documentation.",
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
  },
  {
   "id": "swift/read-the-age",
   "kind": "bad",
   "when": "A sign-up form",
   "title": "Read the age",
   "why": "The keyboard only shows digits.",
   "code": [
    ["+", "let age = Int(ageField.text!)!", "x"],
    [" ", "if age < 18 { showError() }"]
   ],
   "head": "Leave it empty, and the app closes.",
   "told": [
    "The first <code>!</code> is fine here, but the second isn't: an empty text is no number, so you force open a nil.",
    "People can also paste letters. We tried \"12a\" and it crashed. Use <code>guard let</code>."
   ],
   "src": [
    "The Swift book: Optionals",
    "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/thebasics/"
   ],
   "short": "Crashed on an empty field"
  },
  {
   "id": "swift/show-the-first-photo",
   "kind": "bad",
   "when": "A photo app",
   "title": "Show the first photo",
   "why": "No description was given.",
   "code": [
    [" ", "func cover(of album: Album) -> Photo {"],
    ["+", "    return album.photos[0]", "x"],
    [" ", "}"]
   ],
   "head": "New albums crash the app.",
   "told": [
    "Every album starts out empty, and there's no photo 0 in it. Swift stops the program right there. We ran it.",
    "<code>album.photos.first</code> gives you nil instead."
   ],
   "src": [
    "The Swift book: Collection types",
    "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/collectiontypes/"
   ],
   "short": "Empty albums crashed"
  },
  {
   "id": "swift/show-the-progress-in-percent",
   "kind": "bad",
   "when": "A download screen",
   "title": "Show the progress in percent",
   "why": "No description was given.",
   "code": [
    [" ", "func percent(_ done: Int, of total: Int) -> Double {"],
    ["+", "    return Double(done / total) * 100", "x"],
    [" ", "}"]
   ],
   "head": "0%, 0%, 0%, done.",
   "told": [
    "The division happens first, between two Ints, so 1 of 4 is 0. Turning that into a Double is too late.",
    "We got 0.0. Convert first: <code>Double(done) / Double(total) * 100</code>."
   ],
   "src": [
    "The Swift book: Basic operators",
    "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/basicoperators/"
   ],
   "short": "Stuck at zero percent"
  },
  {
   "id": "swift/add-the-free-gift-to-a-copy-2",
   "kind": "bad",
   "when": "A shopping cart",
   "title": "Add the free gift to a copy",
   "why": "The customer's own cart must stay as it is.",
   "code": [
    [" ", "class Cart { var items: [Item] = [] }"],
    [" ", ""],
    [" ", "func withGift(_ cart: Cart) -> Cart {"],
    ["+", "    let copy = cart", "x"],
    [" ", "    copy.items.append(gift)"],
    [" ", "    return copy"],
    [" ", "}"]
   ],
   "head": "There is no copy.",
   "told": [
    "Cart is a class, so <code>copy</code> is just a second name for the same cart. The customer has the gift now.",
    "We ran it: both had two items. If Cart were a struct, this would be right."
   ],
   "src": [
    "The Swift book: Classes are reference types",
    "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/classesandstructures/"
   ],
   "short": "Two names, one cart"
  },
  {
   "id": "swift/go-through-all-the-songs",
   "kind": "bad",
   "when": "A playlist",
   "title": "Go through all the songs",
   "why": "No description was given.",
   "code": [
    ["+", "for i in 0...songs.count {", "x"],
    [" ", "    show(songs[i])"],
    [" ", "}"]
   ],
   "head": "It crashes after the last song.",
   "told": [
    "Three dots include the end, so it asks for one song too many. We ran it.",
    "Use <code>0..&lt;songs.count</code>, or simply <code>for song in songs</code>."
   ],
   "src": [
    "The Swift book: Range operators",
    "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/basicoperators/#Range-Operators"
   ],
   "short": "One step too far"
  },
  {
   "id": "swift/save-the-note",
   "kind": "bad",
   "when": "A notes app",
   "title": "Save the note",
   "why": "No need for do and catch.",
   "code": [
    [" ", "func save(_ note: Data) {"],
    ["+", "    try? note.write(to: fileURL)", "x"],
    [" ", "    showMessage(\"Saved\")"],
    [" ", "}"]
   ],
   "head": "It always says \"Saved\".",
   "told": [
    "<code>try?</code> turns every error into nil and says nothing. The disk can be full, and the user still sees \"Saved\".",
    "We wrote to a folder that doesn't exist: no error, no file."
   ],
   "src": [
    "The Swift book: Error handling",
    "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/errorhandling/"
   ],
   "short": "Said Saved when it wasn't"
  },
  {
   "id": "swift/make-sure-this-runs-on-the-main-thread",
   "kind": "bad",
   "when": "A photo editor",
   "title": "Make sure this runs on the main thread",
   "why": "sync, so it's finished before we go on.",
   "code": [
    [" ", "func refresh() {"],
    ["+", "    DispatchQueue.main.sync {", "x"],
    [" ", "        imageView.image = edited"],
    [" ", "    }"],
    [" ", "}"]
   ],
   "head": "Called from the main thread, the app dies.",
   "told": [
    "The main thread waits for itself to finish. It never will, and the system stops the app. We ran it.",
    "Use <code>async</code>, or mark the function <code>@MainActor</code>."
   ],
   "src": [
    "Apple: DispatchQueue",
    "https://developer.apple.com/documentation/dispatch/dispatchqueue"
   ],
   "short": "Waited for itself"
  },
  {
   "id": "swift/use-size-16-if-nothing-is-saved-yet",
   "kind": "bad",
   "when": "A reading app",
   "title": "Use size 16 if nothing is saved yet",
   "why": "No description was given.",
   "code": [
    ["+", "let saved = UserDefaults.standard.integer(forKey: \"size\")", "x"],
    ["+", "let size: Int? = saved"],
    [" ", "label.font = .systemFont(ofSize: CGFloat(size ?? 16))"]
   ],
   "head": "New users get size 0.",
   "told": [
    "If nothing is saved, <code>integer(forKey:)</code> gives 0, not nil. So the 16 is never used.",
    "We checked: 0. Use <code>object(forKey:) as? Int</code>, or register a default value."
   ],
   "src": [
    "Apple: UserDefaults integer(forKey:)",
    "https://developer.apple.com/documentation/foundation/userdefaults/integer(forkey:)"
   ],
   "short": "Text of size zero"
  },
  {
   "id": "swift/list-the-page-numbers",
   "kind": "bad",
   "when": "A document viewer",
   "title": "List the page numbers",
   "why": "No description was given.",
   "code": [
    [" ", "func pageNumbers(_ pages: Int) -> [String] {"],
    ["+", "    return (1...pages).map { \"Page \\($0)\" }", "x"],
    [" ", "}"]
   ],
   "head": "An empty document crashes the app.",
   "told": [
    "With 0 pages, it becomes <code>1...0</code>, and Swift doesn't allow a range that ends before it starts. We ran it.",
    "It isn't treated as empty, it's a crash. Check for 0 first."
   ],
   "src": [
    "The Swift book: Closed range operator",
    "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/basicoperators/#Closed-Range-Operator"
   ],
   "short": "Zero pages crashed it"
  },
  {
   "id": "swift/allow-exactly-one-character",
   "kind": "fine",
   "when": "A reaction button",
   "title": "Allow exactly one character",
   "why": "People can pick a family emoji.",
   "code": [
    [" ", "func isValid(_ text: String) -> Bool {"],
    ["+", "    return text.count == 1"],
    [" ", "}"]
   ],
   "head": "Swift counts what people see.",
   "told": [
    "The family emoji is made of several parts, but Swift counts it as one character. We ran it and got 1.",
    "In many other languages you'd get 7, 8 or 11."
   ],
   "src": [
    "The Swift book: Counting characters",
    "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/stringsandcharacters/#Counting-Characters"
   ],
   "short": "One emoji is one character"
  },
  {
   "id": "swift/shorter-way-to-unwrap-the-name",
   "kind": "fine",
   "when": "A profile page",
   "title": "Shorter way to unwrap the name",
   "why": "No description was given.",
   "code": [
    ["-", "if let name = name {"],
    ["+", "if let name {"],
    [" ", "    label.text = name"],
    [" ", "}"]
   ],
   "head": "Not a typo.",
   "told": [
    "Since Swift 5.7 you can leave out the second half. Inside, <code>name</code> is no longer optional. We ran it."
   ],
   "src": [
    "The Swift book: Optional binding",
    "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/thebasics/#Optional-Binding"
   ],
   "short": "if let name is enough"
  },
  {
   "id": "swift/remove-the-break-lines-from-the-switch",
   "kind": "fine",
   "when": "A game",
   "title": "Remove the break lines from the switch",
   "why": "No description was given.",
   "code": [
    [" ", "switch level {"],
    [" ", "case 1:"],
    [" ", "    speed = 5"],
    ["-", "    break"],
    [" ", "case 2:"],
    [" ", "    speed = 8"],
    ["-", "    break"],
    [" ", "default:"],
    [" ", "    speed = 10"],
    ["-", "    break"],
    [" ", "}"]
   ],
   "head": "Swift stops by itself.",
   "told": [
    "Each case ends where the next begins. We ran it, and only one ran.",
    "If you want the old behaviour, you have to ask for it with <code>fallthrough</code>."
   ],
   "src": [
    "The Swift book: No implicit fallthrough",
    "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/controlflow/#No-Implicit-Fallthrough"
   ],
   "short": "No break needed"
  },
  {
   "id": "swift/turn-the-texts-into-numbers-and-skip-the-bad-one",
   "kind": "fine",
   "when": "An import tool",
   "title": "Turn the texts into numbers and skip the bad ones",
   "why": "No description was given.",
   "code": [
    ["-", "var numbers: [Int] = []"],
    ["-", "for t in texts {"],
    ["-", "    if let n = Int(t) { numbers.append(n) }"],
    ["-", "}"],
    ["+", "let numbers = texts.compactMap { Int($0) }"]
   ],
   "head": "compactMap drops the failures.",
   "told": [
    "We gave it \"1\", \"x\" and \"3\", and got 1 and 3.",
    "Fair question for a review: should the user be told that something was skipped?"
   ],
   "src": [
    "Apple: compactMap",
    "https://developer.apple.com/documentation/swift/sequence/compactmap(_:)"
   ],
   "short": "compactMap skips nil"
  },
  {
   "id": "swift/remove-the-return",
   "kind": "fine",
   "when": "A price helper",
   "title": "Remove the return",
   "why": "No description was given.",
   "code": [
    [" ", "func total(_ price: Int, _ count: Int) -> Int {"],
    ["-", "    return price * count"],
    ["+", "    price * count"],
    [" ", "}"]
   ],
   "head": "One line returns itself.",
   "told": [
    "If the body is a single expression, Swift returns it. That's been so since version 5.1.",
    "Add a second line, and you need the return again. The compiler tells you."
   ],
   "src": [
    "The Swift book: Functions",
    "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/functions/#Functions-With-an-Implicit-Return"
   ],
   "short": "No return needed"
  },
  {
   "id": "swift/use-0-if-there-are-no-scores",
   "kind": "fine",
   "when": "A score board",
   "title": "Use 0 if there are no scores",
   "why": "No description was given.",
   "code": [
    ["-", "var top = 0"],
    ["-", "if !scores.isEmpty { top = scores[0] }"],
    ["+", "let top = scores.first ?? 0"]
   ],
   "head": "Safe with an empty list.",
   "told": [
    "<code>first</code> is nil when the list is empty, and then <code>??</code> gives 0. We ran it."
   ],
   "src": [
    "The Swift book: Nil-coalescing operator",
    "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/basicoperators/#Nil-Coalescing-Operator"
   ],
   "short": "first ?? 0 is safe"
  }
 ]
});
