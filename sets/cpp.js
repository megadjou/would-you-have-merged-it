add({
 "id": "cpp",
 "name": "C++",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them, except where the answer says it comes from the documentation.",
 "rounds": [
  {
   "id": "cpp/remove-dead-enemies",
   "kind": "bad",
   "when": "A game",
   "title": "Remove dead enemies",
   "why": "No description was given.",
   "code": [
    [" ", "for (auto it = enemies.begin(); it != enemies.end(); ++it) {"],
    [" ", "    if (it->health <= 0)"],
    ["+", "        enemies.erase(it);", "x"],
    [" ", "}"]
   ],
   "head": "After one dead enemy, it's walking in the dark.",
   "told": [
    "erase makes the iterator worthless, and then the loop moves it on. Two dead ones in a row, and one survives. Kill the last one, and it runs off the end.",
    "We ran it with the last one dead, and it crashed. Use <code>std::erase_if</code>, or <code>it = enemies.erase(it)</code>."
   ],
   "src": [
    "cppreference: vector::erase",
    "https://en.cppreference.com/w/cpp/container/vector/erase"
   ],
   "short": "Lost its place in the list"
  },
  {
   "id": "cpp/keep-a-hold-of-the-first-car",
   "kind": "bad",
   "when": "A racing game",
   "title": "Keep a hold of the first car",
   "why": "No description was given.",
   "code": [
    ["+", "Car& leader = cars[0];", "x"],
    [" ", "cars.push_back(newCar);"],
    [" ", "leader.speed = 100;"]
   ],
   "head": "The leader has moved house.",
   "told": [
    "When the vector is full, it moves everything to a bigger place. <code>leader</code> still points at the old address.",
    "We ran it under a memory checker: \"heap-use-after-free\". Take the reference after adding, or keep the index."
   ],
   "src": [
    "cppreference: vector::push_back",
    "https://en.cppreference.com/w/cpp/container/vector/push_back"
   ],
   "short": "The list moved away"
  },
  {
   "id": "cpp/add-a-base-class-for-shapes",
   "kind": "bad",
   "when": "A drawing app",
   "title": "Add a base class for shapes",
   "why": "No description was given.",
   "code": [
    [" ", "struct Shape {"],
    [" ", "    virtual double area() const = 0;"],
    ["+", "    ~Shape() {}", "x"],
    [" ", "};"],
    [" ", "struct Picture : Shape {"],
    [" ", "    std::vector<char> pixels;"],
    [" ", "    double area() const override { return pixels.size(); }"],
    [" ", "};"],
    [" ", ""],
    [" ", "Shape* s = new Picture;"],
    [" ", "delete s;"]
   ],
   "head": "The pixels are never freed.",
   "told": [
    "Delete it through the base class, and only the base class cleans up. By the rules, anything may happen here.",
    "We ran it, and Picture's cleanup wasn't called. Write <code>virtual ~Shape() = default;</code>."
   ],
   "src": [
    "C++ Core Guidelines: C.35",
    "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Rc-dtor-virtual"
   ],
   "short": "Half the cleanup"
  },
  {
   "id": "cpp/put-all-the-animals-into-one-list",
   "kind": "bad",
   "when": "A pet shop",
   "title": "Put all the animals into one list",
   "why": "No description was given.",
   "code": [
    [" ", "struct Animal { virtual std::string sound() const { return \"...\"; } };"],
    [" ", "struct Dog : Animal { std::string sound() const override { return \"Woof\"; } };"],
    [" ", ""],
    ["+", "std::vector<Animal> animals;", "x"],
    [" ", "animals.push_back(Dog{});"],
    [" ", "std::cout << animals[0].sound();"]
   ],
   "head": "The dog says \"...\".",
   "told": [
    "The list has room for an Animal, so only the Animal part goes in. The Dog is cut off.",
    "We ran it. Use <code>std::vector&lt;std::unique_ptr&lt;Animal>></code>."
   ],
   "src": [
    "C++ Core Guidelines: ES.63, don't slice",
    "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Res-slice"
   ],
   "short": "Sliced the dog"
  },
  {
   "id": "cpp/avoid-copying-the-text",
   "kind": "bad",
   "when": "A log file",
   "title": "Avoid copying the text",
   "why": "string_view is faster.",
   "code": [
    ["+", "std::string_view line = user.name() + \" logged in\";", "x"],
    [" ", "write(line);"]
   ],
   "head": "It's looking at something that's gone.",
   "told": [
    "The joined text is a temporary, and it's thrown away at the end of that line. A string_view never keeps anything alive.",
    "We ran it under a memory checker: \"heap-use-after-free\". Use <code>std::string</code> here."
   ],
   "src": [
    "cppreference: basic_string_view",
    "https://en.cppreference.com/w/cpp/string/basic_string_view"
   ],
   "short": "A view of nothing"
  },
  {
   "id": "cpp/lock-the-playlist-while-adding-a-song",
   "kind": "bad",
   "when": "A music player",
   "title": "Lock the playlist while adding a song",
   "why": "No description was given.",
   "code": [
    [" ", "void add(Song song) {"],
    ["+", "    std::lock_guard<std::mutex>{mutex};", "x"],
    [" ", "    songs.push_back(song);"],
    [" ", "}"]
   ],
   "head": "Locked and unlocked before the song goes in.",
   "told": [
    "The guard has no name, so it's a temporary, and it's gone at the semicolon.",
    "We ran it with a guard that tells us: \"locked, unlocked, adding\". Give it a name: <code>std::lock_guard guard(mutex);</code>."
   ],
   "src": [
    "C++ Core Guidelines: CP.44",
    "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Rconc-name"
   ],
   "short": "A lock without a name"
  },
  {
   "id": "cpp/don-t-greet-people-we-don-t-know",
   "kind": "bad",
   "when": "A birthday app",
   "title": "Don't greet people we don't know",
   "why": "Unknown people have age 0.",
   "code": [
    [" ", "std::map<std::string, int> ages;"],
    [" ", ""],
    [" ", "bool known(const std::string& name) {"],
    ["+", "    return ages[name] != 0;", "x"],
    [" ", "}"]
   ],
   "head": "Asking about someone puts them on the list.",
   "told": [
    "With square brackets, a missing entry is created on the spot.",
    "We ran it: one question about Bob, and the map had one more. Use <code>ages.contains(name)</code>."
   ],
   "src": [
    "cppreference: map::operator[]",
    "https://en.cppreference.com/w/cpp/container/map/operator_at"
   ],
   "short": "Asking added Bob"
  },
  {
   "id": "cpp/switch-everyone-to-active",
   "kind": "bad",
   "when": "A user list",
   "title": "Switch everyone to active",
   "why": "No description was given.",
   "code": [
    ["+", "for (auto user : users) {", "x"],
    [" ", "    user.active = true;"],
    [" ", "}"]
   ],
   "head": "Nobody was switched.",
   "told": [
    "<code>auto</code> makes a copy each time. You changed the copies.",
    "We ran it. Write <code>auto&amp; user</code>."
   ],
   "src": [
    "C++ Core Guidelines: ES.71",
    "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Res-for-range"
   ],
   "short": "Changed copies"
  },
  {
   "id": "cpp/move-the-text-instead-of-copying-it",
   "kind": "bad",
   "when": "A mail server",
   "title": "Move the text instead of copying it",
   "why": "No description was given.",
   "code": [
    ["+", "send(std::move(text));", "x"],
    [" ", "log(\"Sent: \" + text);"]
   ],
   "head": "The log says \"Sent: \" and nothing else.",
   "told": [
    "Moving means the other side may take the contents. What you have left can be anything, and mostly it's empty.",
    "We ran it with a long text and got an empty one. Log first, then move."
   ],
   "src": [
    "cppreference: std::move",
    "https://en.cppreference.com/w/cpp/utility/move"
   ],
   "short": "Read it after giving it away"
  },
  {
   "id": "cpp/compare-each-stop-with-the-next",
   "kind": "bad",
   "when": "A bus timetable",
   "title": "Compare each stop with the next",
   "why": "Stop one before the end.",
   "code": [
    ["+", "for (size_t i = 0; i < stops.size() - 1; i++) {", "x"],
    [" ", "    compare(stops[i], stops[i + 1]);"],
    [" ", "}"]
   ],
   "head": "With no stops at all, it runs off into nowhere.",
   "told": [
    "size() is unsigned, so 0 minus 1 is not −1. It's 18446744073709551615.",
    "We ran it with an empty list and it crashed. Write <code>i + 1 &lt; stops.size()</code>."
   ],
   "src": [
    "C++ Core Guidelines: ES.107",
    "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Res-subscripts"
   ],
   "short": "Zero minus one is huge"
  },
  {
   "id": "cpp/show-what-went-wrong",
   "kind": "bad",
   "when": "A file reader",
   "title": "Show what went wrong",
   "why": "No description was given.",
   "code": [
    [" ", "try {"],
    [" ", "    load(path);"],
    ["+", "} catch (std::exception e) {", "x"],
    [" ", "    std::cout << e.what();"],
    [" ", "}"]
   ],
   "head": "What went wrong: \"std::exception\".",
   "told": [
    "Catching without a <code>&amp;</code> copies only the base part, and the real message is cut off.",
    "We ran it with \"disk full\" and never saw that. Write <code>const std::exception&amp; e</code>."
   ],
   "src": [
    "C++ Core Guidelines: E.15",
    "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Re-exception-ref"
   ],
   "short": "Cut off the message"
  },
  {
   "id": "cpp/let-two-places-own-the-model",
   "kind": "bad",
   "when": "A scene editor",
   "title": "Let two places own the model",
   "why": "shared_ptr is made for sharing.",
   "code": [
    [" ", "Model* model = new Model;"],
    [" ", "std::shared_ptr<Model> scene(model);"],
    ["+", "std::shared_ptr<Model> preview(model);", "x"]
   ],
   "head": "Freed twice.",
   "told": [
    "These two don't know about each other. Each counts to one, and each deletes the model when it's done.",
    "We ran it under a memory checker, and it stopped at the second delete. Share the pointer itself: <code>auto preview = scene;</code>."
   ],
   "src": [
    "cppreference: shared_ptr",
    "https://en.cppreference.com/w/cpp/memory/shared_ptr"
   ],
   "short": "Two owners, two deletes"
  },
  {
   "id": "cpp/remove-the-check-before-delete",
   "kind": "fine",
   "when": "A window manager",
   "title": "Remove the check before delete",
   "why": "No description was given.",
   "code": [
    ["-", "if (window != nullptr)"],
    ["-", "    delete window;"],
    ["+", "delete window;"]
   ],
   "head": "Deleting nothing is allowed.",
   "told": [
    "C++ promises that <code>delete nullptr</code> does nothing. We ran it.",
    "Even better would be a unique_ptr, and no delete at all."
   ],
   "src": [
    "cppreference: delete",
    "https://en.cppreference.com/w/cpp/language/delete"
   ],
   "short": "Deleting nullptr is fine"
  },
  {
   "id": "cpp/return-the-whole-list",
   "kind": "fine",
   "when": "A map app",
   "title": "Return the whole list",
   "why": "Isn't that a big copy?",
   "code": [
    ["-", "void findRoute(std::vector<Point>& result);"],
    ["+", "std::vector<Point> findRoute() {"],
    ["+", "    std::vector<Point> route(100'000);"],
    ["+", "    // ..."],
    ["+", "    return route;"],
    ["+", "}"]
   ],
   "head": "Nothing is copied.",
   "told": [
    "The list is built right where the caller wants it, or at worst moved, which costs next to nothing.",
    "We ran it and compared the addresses: same place, inside and out."
   ],
   "src": [
    "C++ Core Guidelines: F.20",
    "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Rf-out"
   ],
   "short": "Returning a vector is cheap"
  },
  {
   "id": "cpp/look-up-and-check-in-one-line",
   "kind": "fine",
   "when": "A phone book",
   "title": "Look up and check in one line",
   "why": "No description was given.",
   "code": [
    ["-", "auto it = phones.find(name);"],
    ["-", "if (it != phones.end())"],
    ["+", "if (auto it = phones.find(name); it != phones.end())"],
    [" ", "    call(it->second);"]
   ],
   "head": "That's allowed since C++17.",
   "told": [
    "First the part before the semicolon, then the check. And <code>it</code> doesn't hang around afterwards.",
    "We ran it with a name that's there and one that isn't."
   ],
   "src": [
    "cppreference: if with initializer",
    "https://en.cppreference.com/w/cpp/language/if"
   ],
   "short": "An if can start with a variable"
  },
  {
   "id": "cpp/keep-a-reference-to-the-result",
   "kind": "fine",
   "when": "A greeting",
   "title": "Keep a reference to the result",
   "why": "The function returns a new text.",
   "code": [
    ["+", "const std::string& name = makeName();"],
    [" ", "greet(name);"]
   ],
   "head": "This one stays alive.",
   "told": [
    "Tie a temporary to a const reference, and C++ keeps it until the reference goes away. It's a special rule.",
    "We ran it under a memory checker, and it had nothing to say."
   ],
   "src": [
    "cppreference: Lifetime of a temporary",
    "https://en.cppreference.com/w/cpp/language/reference_initialization"
   ],
   "short": "The reference keeps it alive"
  },
  {
   "id": "cpp/put-quotes-into-the-number",
   "kind": "fine",
   "when": "A game",
   "title": "Put quotes into the number",
   "why": "No description was given.",
   "code": [
    ["-", "int prize = 1000000;"],
    ["+", "int prize = 1'000'000;"]
   ],
   "head": "Only for your eyes.",
   "told": [
    "C++ ignores the little quotes, and you can see at once that it's a million. We ran it."
   ],
   "src": [
    "cppreference: Integer literal",
    "https://en.cppreference.com/w/cpp/language/integer_literal"
   ],
   "short": "Quotes in numbers are fine"
  },
  {
   "id": "cpp/call-the-function-right-where-it-s-written",
   "kind": "fine",
   "when": "A shop",
   "title": "Call the function right where it's written",
   "why": "No description was given.",
   "code": [
    ["-", "double discount;"],
    ["-", "if (vip) discount = 0.2;"],
    ["-", "else discount = 0.05;"],
    ["+", "const double discount = [&] {"],
    ["+", "    if (vip) return 0.2;"],
    ["+", "    return 0.05;"],
    ["+", "}();"]
   ],
   "head": "Mind the () at the end.",
   "told": [
    "The little function runs at once, and its answer goes into discount. That way it can be const.",
    "We ran it for both kinds of customer."
   ],
   "src": [
    "C++ Core Guidelines: ES.28",
    "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Res-lambda-init"
   ],
   "short": "A lambda that runs at once"
  },
  {
   "id": "cpp/remove-the-loop",
   "kind": "fine",
   "when": "A spam filter",
   "title": "Remove the loop",
   "why": "No description was given.",
   "code": [
    ["-", "mails.erase(std::remove_if(mails.begin(), mails.end(), isSpam),"],
    ["-", "            mails.end());"],
    ["+", "std::erase_if(mails, isSpam);"]
   ],
   "head": "C++20 cleaned that up.",
   "told": [
    "It removes everything that matches, and it doesn't trip over its own feet. We ran both, with the same result."
   ],
   "src": [
    "cppreference: std::erase_if (vector)",
    "https://en.cppreference.com/w/cpp/container/vector/erase2"
   ],
   "short": "erase_if does it all"
  },
  {
   "id": "cpp/take-the-pair-apart",
   "kind": "fine",
   "when": "An address list",
   "title": "Take the pair apart",
   "why": "No description was given.",
   "code": [
    ["-", "for (const auto& entry : phones)"],
    ["-", "    print(entry.first, entry.second);"],
    ["+", "for (const auto& [name, number] : phones)"],
    ["+", "    print(name, number);"]
   ],
   "head": "Same loop, better names.",
   "told": [
    "C++17 can split a pair while looping. With <code>&amp;</code>, nothing is copied. We ran it."
   ],
   "src": [
    "cppreference: Structured bindings",
    "https://en.cppreference.com/w/cpp/language/structured_binding"
   ],
   "short": "Pairs can be split"
  }
 ]
});
