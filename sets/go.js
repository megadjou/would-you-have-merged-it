add({
 "id": "go",
 "name": "Go",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them, except where the answer says it comes from the documentation.",
 "rounds": [
  {
   "id": "go/load-the-customer-before-greeting-them",
   "kind": "bad",
   "when": "A shop",
   "title": "Load the customer before greeting them",
   "why": "Only load when we have an id.",
   "code": [
    [" ", "var user *User"],
    [" ", "if id != 0 {"],
    ["+", "    user, err := load(id)", "x"],
    [" ", "    if err != nil {"],
    [" ", "        return err"],
    [" ", "    }"],
    [" ", "    log.Println(\"found\", user.Name)"],
    [" ", "}"],
    [" ", "greet(user)"]
   ],
   "head": "greet gets nothing.",
   "told": [
    "<code>:=</code> makes a new <code>user</code> that only lives inside the if. The one outside is still nil.",
    "We ran it. The log said \"found Ada\", then greet crashed. Declare <code>err</code> first and use a plain <code>=</code>."
   ],
   "src": [
    "Go spec: Short variable declarations",
    "https://go.dev/ref/spec#Short_variable_declarations"
   ],
   "short": "A second user with the same name"
  },
  {
   "id": "go/count-how-often-each-word-appears",
   "kind": "bad",
   "when": "A text editor",
   "title": "Count how often each word appears",
   "why": "No description was given.",
   "code": [
    [" ", "func countWords(words []string) map[string]int {"],
    ["+", "    var count map[string]int", "x"],
    [" ", "    for _, w := range words {"],
    [" ", "        count[w]++"],
    [" ", "    }"],
    [" ", "    return count"],
    [" ", "}"]
   ],
   "head": "The first word crashes it.",
   "told": [
    "The map was declared, but never made. You can read from a nil map, but writing to one panics.",
    "We ran it: \"assignment to entry in nil map\". Use <code>make(map[string]int)</code>."
   ],
   "src": [
    "Go blog: Go maps in action",
    "https://go.dev/blog/maps"
   ],
   "short": "Wrote to a map that wasn't there"
  },
  {
   "id": "go/add-ourselves-to-the-first-two-test-readers",
   "kind": "bad",
   "when": "A newsletter",
   "title": "Add ourselves to the first two test readers",
   "why": "The big list stays as it is.",
   "code": [
    [" ", "firstTwo := readers[:2]"],
    ["+", "testers := append(firstTwo, \"me@example.com\")", "x"],
    [" ", "send(testers, draft)"],
    [" ", "send(readers, final)"]
   ],
   "head": "The third reader is gone, and you get two newsletters.",
   "told": [
    "<code>readers[:2]</code> is not a copy, it's a window onto the same list. There was room after it, so append wrote right over reader number three.",
    "We ran it with three readers. Use <code>slices.Clone(readers[:2])</code> before you append."
   ],
   "src": [
    "Go blog: Slices, usage and internals",
    "https://go.dev/blog/slices-intro"
   ],
   "short": "Overwrote the third reader"
  },
  {
   "id": "go/return-our-own-error-type",
   "kind": "bad",
   "when": "A signup form",
   "title": "Return our own error type",
   "why": "So the caller can see which field was wrong.",
   "code": [
    ["+", "func check(f Form) error {"],
    ["+", "    var problem *FieldError"],
    ["+", "    if f.Email == \"\" {"],
    ["+", "        problem = &FieldError{\"email\"}"],
    ["+", "    }"],
    ["+", "    return problem", "x"],
    ["+", "}"]
   ],
   "head": "Every form is wrong, even the good ones.",
   "told": [
    "An <code>error</code> holds a type and a value. Here the value is nil but the type isn't, so <code>err != nil</code> is true.",
    "We ran it with a correct form and it was refused. Write <code>return nil</code> when all is well."
   ],
   "src": [
    "Go FAQ: Why is my nil error value not equal to nil?",
    "https://go.dev/doc/faq#nil_error"
   ],
   "short": "A nil that wasn't nil"
  },
  {
   "id": "go/close-every-file-we-open",
   "kind": "bad",
   "when": "A photo archive",
   "title": "Close every file we open",
   "why": "No more leaks.",
   "code": [
    [" ", "for _, name := range names {"],
    [" ", "    f, err := os.Open(name)"],
    [" ", "    if err != nil {"],
    [" ", "        return err"],
    [" ", "    }"],
    ["+", "    defer f.Close()", "x"],
    [" ", "    index(f)"],
    [" ", "}"]
   ],
   "head": "Nothing is closed until the very end.",
   "told": [
    "<code>defer</code> waits for the function to finish, not for the next turn of the loop.",
    "We ran it with 100 files and all 100 were open at once. With enough photos you hit the system's limit. Move the body into its own function."
   ],
   "src": [
    "Go spec: Defer statements",
    "https://go.dev/ref/spec#Defer_statements"
   ],
   "short": "Kept every file open"
  },
  {
   "id": "go/switch-everyone-to-active",
   "kind": "bad",
   "when": "A user list",
   "title": "Switch everyone to active",
   "why": "No description was given.",
   "code": [
    [" ", "for _, user := range users {"],
    ["+", "    user.Active = true", "x"],
    [" ", "}"],
    [" ", "save(users)"]
   ],
   "head": "Nobody was switched.",
   "told": [
    "<code>user</code> is a copy of each entry. You changed the copy, and then it was thrown away.",
    "We ran it and all of them were still false. Use <code>users[i].Active = true</code>."
   ],
   "src": [
    "Go spec: For statements with range clause",
    "https://go.dev/ref/spec#For_range"
   ],
   "short": "Changed a copy"
  },
  {
   "id": "go/resize-all-the-pictures-at-the-same-time",
   "kind": "bad",
   "when": "An image resizer",
   "title": "Resize all the pictures at the same time",
   "why": "Wait for all of them, then say done.",
   "code": [
    [" ", "var wg sync.WaitGroup"],
    [" ", "for _, p := range pictures {"],
    [" ", "    go func() {"],
    ["+", "        wg.Add(1)", "x"],
    [" ", "        defer wg.Done()"],
    [" ", "        resize(p)"],
    [" ", "    }()"],
    [" ", "}"],
    [" ", "wg.Wait()"],
    [" ", "fmt.Println(\"done\")"]
   ],
   "head": "It says done before it has started.",
   "told": [
    "<code>Wait</code> can run before any of the goroutines got around to counting themselves. Zero to wait for, so off it goes.",
    "We ran it and \"done\" came first. Call <code>wg.Add(1)</code> before <code>go</code>."
   ],
   "src": [
    "Go docs: WaitGroup.Add",
    "https://pkg.go.dev/sync#WaitGroup.Add"
   ],
   "short": "Done before it began"
  },
  {
   "id": "go/send-the-user-as-json",
   "kind": "bad",
   "when": "A small API",
   "title": "Send the user as JSON",
   "why": "No description was given.",
   "code": [
    ["+", "type user struct {"],
    ["+", "    name  string", "x"],
    ["+", "    email string", "x"],
    ["+", "}"],
    [" ", ""],
    [" ", "json.NewEncoder(w).Encode(user{\"Ada\", \"ada@example.com\"})"]
   ],
   "head": "The answer is {}.",
   "told": [
    "In Go a small first letter means private, and the JSON package can't see private fields. It doesn't complain either.",
    "We ran it. Call them <code>Name</code> and <code>Email</code>, and add tags for the small letters."
   ],
   "src": [
    "Go docs: json.Marshal",
    "https://pkg.go.dev/encoding/json#Marshal"
   ],
   "short": "Sent an empty object"
  },
  {
   "id": "go/show-the-order-number",
   "kind": "bad",
   "when": "An order page",
   "title": "Show the order number",
   "why": "Sprintf is a bit much for one number.",
   "code": [
    ["-", "title := fmt.Sprintf(\"Order %d\", id)"],
    ["+", "title := \"Order \" + string(id)", "x"]
   ],
   "head": "Order 65 is called \"Order A\".",
   "told": [
    "<code>string(65)</code> doesn't write the number, it gives you character number 65.",
    "We ran it. Go's own checker warns about this one. Use <code>strconv.Itoa(id)</code>."
   ],
   "src": [
    "Go spec: Conversions to and from a string type",
    "https://go.dev/ref/spec#Conversions_to_and_from_a_string_type"
   ],
   "short": "Order A"
  },
  {
   "id": "go/count-visits-per-page",
   "kind": "bad",
   "when": "A visitor counter",
   "title": "Count visits per page",
   "why": "The web server calls this for every request.",
   "code": [
    [" ", "var visits = map[string]int{}"],
    [" ", ""],
    [" ", "func handle(w http.ResponseWriter, r *http.Request) {"],
    ["+", "    visits[r.URL.Path]++", "x"],
    [" ", "    show(w, visits[r.URL.Path])"],
    [" ", "}"]
   ],
   "head": "Two visitors at once take down the whole server.",
   "told": [
    "Every request runs on its own goroutine, and a map can't be written from two at once. Go notices and stops the program. <code>recover</code> can't save you.",
    "We ran it with a crowd: \"fatal error: concurrent map\". Put a <code>sync.Mutex</code> around it."
   ],
   "src": [
    "Go FAQ: Why are map operations not atomic?",
    "https://go.dev/doc/faq#atomic_maps"
   ],
   "short": "Two visitors, no server"
  },
  {
   "id": "go/log-how-long-the-report-takes",
   "kind": "bad",
   "when": "A report",
   "title": "Log how long the report takes",
   "why": "defer runs at the end, so it measures everything.",
   "code": [
    [" ", "func buildReport() {"],
    [" ", "    start := time.Now()"],
    ["+", "    defer log.Println(\"took\", time.Since(start))", "x"],
    [" ", "    collect()"],
    [" ", "    write()"],
    [" ", "}"]
   ],
   "head": "Every report takes no time at all.",
   "told": [
    "The call is delayed, but its arguments are worked out right away, at the top.",
    "We ran it with a half second job and it logged a few hundred nanoseconds. Wrap it: <code>defer func() { ... }()</code>."
   ],
   "src": [
    "Go spec: Defer statements",
    "https://go.dev/ref/spec#Defer_statements"
   ],
   "short": "Measured nothing"
  },
  {
   "id": "go/wait-five-seconds-before-trying-again",
   "kind": "bad",
   "when": "A payment client",
   "title": "Wait five seconds before trying again",
   "why": "Give the bank a moment.",
   "code": [
    [" ", "for !pay(order) {"],
    ["+", "    time.Sleep(5)", "x"],
    [" ", "}"]
   ],
   "head": "The bank gets no moment.",
   "told": [
    "A plain number is counted in nanoseconds. Five of those are over before you've read this word.",
    "We ran it: thousands of attempts in a tenth of a second. Write <code>5 * time.Second</code>."
   ],
   "src": [
    "Go docs: time.Duration",
    "https://pkg.go.dev/time#Duration"
   ],
   "short": "Waited five nanoseconds"
  },
  {
   "id": "go/remove-the-strange-copy-line",
   "kind": "fine",
   "when": "A mail queue",
   "title": "Remove the strange copy line",
   "why": "Old habit, no longer needed.",
   "code": [
    [" ", "for _, mail := range mails {"],
    ["-", "    mail := mail"],
    [" ", "    go send(mail)"],
    [" ", "}"]
   ],
   "head": "It used to be needed.",
   "told": [
    "Before Go 1.22 all the goroutines shared one <code>mail</code>, and most got the last one. Now each turn has its own.",
    "We ran it on Go 1.24 and every mail went out once. Just check the version in your go.mod."
   ],
   "src": [
    "Go blog: Fixing for loops in Go 1.22",
    "https://go.dev/blog/loopvar-preview"
   ],
   "short": "Loops are fixed since 1.22"
  },
  {
   "id": "go/don-t-check-if-the-price-exists",
   "kind": "fine",
   "when": "A price list",
   "title": "Don't check if the price exists",
   "why": "No description was given.",
   "code": [
    [" ", "var discounts map[string]int"],
    ["-", "if d, ok := discounts[code]; ok {"],
    ["-", "    total -= d"],
    ["-", "}"],
    ["+", "total -= discounts[code]"]
   ],
   "head": "Reading from a nil map is fine.",
   "told": [
    "It gives you the zero value, and minus 0 changes nothing. Only writing would crash.",
    "We ran it with a map that was never made."
   ],
   "src": [
    "Go spec: Index expressions",
    "https://go.dev/ref/spec#Index_expressions"
   ],
   "short": "Reading a nil map gives zero"
  },
  {
   "id": "go/don-t-create-the-list-first",
   "kind": "fine",
   "when": "A search page",
   "title": "Don't create the list first",
   "why": "No description was given.",
   "code": [
    ["-", "results := make([]Item, 0)"],
    ["+", "var results []Item"],
    [" ", "for _, item := range all {"],
    [" ", "    if item.Matches(q) {"],
    [" ", "        results = append(results, item)"],
    [" ", "    }"],
    [" ", "}"]
   ],
   "head": "append doesn't mind nil.",
   "told": [
    "A nil slice has length zero, and append makes room when it needs to. We ran it.",
    "One difference: as JSON, an empty nil slice becomes <code>null</code>, not <code>[]</code>."
   ],
   "src": [
    "Go wiki: Declaring empty slices",
    "https://go.dev/wiki/CodeReviewComments#declaring-empty-slices"
   ],
   "short": "append works on nil"
  },
  {
   "id": "go/return-a-pointer-to-a-local-variable",
   "kind": "fine",
   "when": "A game",
   "title": "Return a pointer to a local variable",
   "why": "No description was given.",
   "code": [
    ["+", "func newPlayer(name string) *Player {"],
    ["+", "    p := Player{Name: name, Lives: 3}"],
    ["+", "    return &p"],
    ["+", "}"]
   ],
   "head": "Go keeps it for you.",
   "told": [
    "In C this would be a disaster. Go sees that the player is still needed and puts it somewhere that lasts.",
    "We ran it, and the player was fine after the function ended."
   ],
   "src": [
    "Go FAQ: Heap or stack?",
    "https://go.dev/doc/faq#stack_or_heap"
   ],
   "short": "The pointer stays good"
  },
  {
   "id": "go/unlock-before-doing-the-work",
   "kind": "fine",
   "when": "A bank account",
   "title": "Unlock before doing the work?",
   "why": "Looks like the wrong order, but it's meant that way.",
   "code": [
    [" ", "func (a *Account) add(cents int) {"],
    [" ", "    a.mu.Lock()"],
    ["-", "    a.balance += cents"],
    ["-", "    a.mu.Unlock()"],
    ["+", "    defer a.mu.Unlock()"],
    ["+", "    a.balance += cents"],
    [" ", "}"]
   ],
   "head": "defer waits.",
   "told": [
    "It's written second, but it runs last, when the function ends. Even if something in between panics.",
    "We ran it with 1000 goroutines and no cent was lost."
   ],
   "src": [
    "Effective Go: Defer",
    "https://go.dev/doc/effective_go#defer"
   ],
   "short": "defer unlocks at the end"
  },
  {
   "id": "go/delete-old-sessions-while-going-through-them",
   "kind": "fine",
   "when": "A session store",
   "title": "Delete old sessions while going through them",
   "why": "No description was given.",
   "code": [
    [" ", "for id, s := range sessions {"],
    ["+", "    if s.Expired() {"],
    ["+", "        delete(sessions, id)"],
    ["+", "    }"],
    [" ", "}"]
   ],
   "head": "For Go maps, that's allowed.",
   "told": [
    "Most languages would throw an error here. The Go rules say it's fine: a deleted entry just won't come up any more.",
    "We ran it with 1000 sessions."
   ],
   "src": [
    "Go spec: For statements with range clause",
    "https://go.dev/ref/spec#For_range"
   ],
   "short": "Deleting while looping is allowed"
  },
  {
   "id": "go/close-the-queue-before-the-workers-are-finished",
   "kind": "fine",
   "when": "A work queue",
   "title": "Close the queue before the workers are finished",
   "why": "Nothing new is coming, the rest still gets done.",
   "code": [
    [" ", "for _, job := range jobs {"],
    [" ", "    queue <- job"],
    [" ", "}"],
    ["+", "close(queue)"],
    [" ", ""],
    [" ", "// elsewhere: for job := range queue { do(job) }"]
   ],
   "head": "Closed for new work only.",
   "told": [
    "What's already in the channel can still be read. The loop ends once it's empty.",
    "We ran it with ten jobs waiting and all ten were done. Sending to a closed channel would panic, though."
   ],
   "src": [
    "Go spec: Close",
    "https://go.dev/ref/spec#Close"
   ],
   "short": "The queue still empties"
  },
  {
   "id": "go/remove-all-the-break-lines",
   "kind": "fine",
   "when": "A calendar",
   "title": "Remove all the break lines",
   "why": "No description was given.",
   "code": [
    [" ", "switch day {"],
    [" ", "case \"Sat\", \"Sun\":"],
    [" ", "    price = 20"],
    ["-", "    break"],
    [" ", "default:"],
    [" ", "    price = 12"],
    ["-", "    break"],
    [" ", "}"]
   ],
   "head": "Go stops by itself.",
   "told": [
    "Each case ends where the next one begins. We ran it for a Saturday and a Monday.",
    "If you want the old behaviour, there's <code>fallthrough</code>."
   ],
   "src": [
    "Go spec: Switch statements",
    "https://go.dev/ref/spec#Switch_statements"
   ],
   "short": "No break needed"
  }
 ]
});
