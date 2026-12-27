K_='https://kotlinlang.org/docs/'
S['kotlin']['rounds']+=[
q('bad','A profile page','Show the user\'s name','Everybody has a name.','''
 fun title(user: User): String {
+    return user.name!!.uppercase()«
 }''','The first user without a name crashes it.',['Two exclamation marks mean "trust me, it\'s not null". Kotlin does, and throws a NullPointerException when you\'re wrong.','Use <code>user.name?.uppercase() ?: "Guest"</code>.'],['Kotlin docs: Null safety',K_+'null-safety.html'],'Trusted a null'),
q('bad','A login check','Use three equals signs to be strict','Like in JavaScript.','''
-if (role == "admin") {
+if (role === "admin") {«
     showAdminMenu()
 }''','Admins lose their menu.',['In Kotlin, <code>===</code> asks if it\'s the very same object. Text that comes from a database or a file never is.','We built the same word at runtime: <code>==</code> said true, <code>===</code> said false.'],['Kotlin docs: Equality',K_+'equality.html'],'Same word, different object'),
q('bad','An API client','Set the token after login','lateinit, because we don\'t have it yet.','''
 class Api {
+    lateinit var token: String‹
 
     fun login(name: String) { token = fetchToken(name) }
+    fun header() = "Bearer $token"«
 }''','Call anything before login, and it crashes.',['<code>lateinit</code> is a promise that you\'ll set it before anyone reads it. Nothing here makes sure of that.','We ran it: UninitializedPropertyAccessException. A nullable token would make you handle the case.'],['Kotlin docs: Late-initialized properties',K_+'properties.html#late-initialized-properties-and-variables'],'Read before it was set','Right. That promise gets broken in header().'),
q('bad','A help desk','Find a free agent, or null','','''
+val agent = agents.first { it.isFree }«
 if (agent == null) {
     return "Everyone is busy"
 }''','When everyone is busy, it crashes.',['<code>first</code> throws if nothing matches. We ran it and got a NoSuchElementException.','You wanted <code>firstOrNull</code>. The compiler even warns that this check is always false.'],['Kotlin docs: Retrieve single elements',K_+'collection-elements.html'],'Nobody free, so it crashed'),
q('bad','A sign-up form','Read the age','','''
+val age = ageField.text.toString().toInt()«
 if (age < 18) showError()''','An empty field crashes the app.',['<code>toInt</code> throws when the text isn\'t a number, and an empty field isn\'t one. We tried "12a".','<code>toIntOrNull()</code> gives you null, and you can show a message.'],['Kotlin docs: Strings to numbers','https://kotlinlang.org/api/core/kotlin-stdlib/kotlin.text/to-int-or-null.html'],'Crashed on an empty field'),
q('bad','An order screen','Work on a copy of the order','','''
 data class Order(val items: MutableList<Item>)
 
+val draft = order.copy()«
+draft.items.add(gift)''','The real order got the gift too.',['<code>copy()</code> makes a new Order, but it points to the same list.','We added to the copy, and the original had two items. Copy the list as well: <code>order.copy(items = order.items.toMutableList())</code>.'],['Kotlin docs: Data classes, copying',K_+'data-classes.html#copying'],'Changed the original too'),
q('bad','A settings page','Save only if something changed','Data classes compare themselves.','''
 data class User(val name: String) {
+    var email = ""«
 }
 
 fun save(old: User, new: User) {
     if (old == new) return
     database.write(new)
 }''','A new email is never saved.',['A data class only compares what\'s in the round brackets. The email is outside, so it\'s ignored.','We ran it with two different emails, and it said they\'re equal.'],['Kotlin docs: Properties in the class body',K_+'data-classes.html#properties-declared-in-the-class-body'],'Didn\'t see the new email'),
q('bad','A download screen','Show the progress in percent','','''
 fun percent(done: Int, total: Int): Int {
+    return done / total * 100«
 }''','0%, 0%, 0%, done.',['Dividing two Ints drops everything after the point, so 1 of 4 is 0. We ran it.','Multiply first: <code>done * 100 / total</code>.'],['Kotlin docs: Division of integers',K_+'numbers.html#division-of-integers'],'Stuck at zero percent'),
q('bad','A phone app','Load the data when the button is tapped','','''
 button.setOnClickListener {
+    val news = runBlocking { api.loadNews() }«
     show(news)
 }''','The app freezes until the network answers.',['<code>runBlocking</code> does what it says: it blocks this thread, and this is the one that draws the screen.','With a slow connection, Android asks the user if they want to close your app. Use <code>lifecycleScope.launch</code>. This one comes from the documentation.'],['Kotlin docs: Coroutines basics',K_+'coroutines-basics.html'],'Froze the screen'),
q('fine','A welcome page','Shorter check for a missing name','','''
-val name = if (user != null && user.name != null)
-    user.name else "Guest"
+val name = user?.name ?: "Guest"''','Covers both cases.',['If the user or the name is null, you get "Guest". The <code>?:</code> is called the Elvis operator. Turn your head to the left.'],['Kotlin docs: Elvis operator',K_+'null-safety.html#elvis-operator'],'Elvis handles both'),
q('fine','A login check','Replace equals with ==','','''
-if (name.equals(saved)) {
+if (name == saved) {
     welcome()
 }''','In Kotlin that\'s the right one.',['<code>==</code> calls equals for you, and it also copes with null. We ran it with two separately built words.','Coming from Java, it takes a while to trust it.'],['Kotlin docs: Structural equality',K_+'equality.html#structural-equality'],'== compares the content'),
q('fine','A mail sender','Replace three functions with one','','''
-fun send(to: String) = send(to, "Hello")
-fun send(to: String, subject: String) =
-    send(to, subject, false)
-fun send(to: String, subject: String, urgent: Boolean) {
+fun send(to: String, subject: String = "Hello",
+         urgent: Boolean = false) {
     mailer.send(to, subject, urgent)
 }''','All the old calls still work.',['Callers can leave out what has a default, or name just the one they want: <code>send("ann", urgent = true)</code>.','Only Java code that calls this needs <code>@JvmOverloads</code>.'],['Kotlin docs: Default arguments',K_+'functions.html#parameters-with-default-values'],'Defaults replace overloads'),
q('fine','A settings holder','Turn the class into an object','','''
-class Config private constructor() {
-    companion object { val instance = Config() }
+object Config {
     val timeout = 30
 }''','One instance, made for you.',['An <code>object</code> exists exactly once, and is created safely the first time it\'s used.','The old version did the same thing by hand.'],['Kotlin docs: Object declarations',K_+'object-declarations.html'],'object is a singleton'),
q('fine','A countdown','Count backwards','','''
-var i = 10
-while (i >= 1) {
-    show(i)
-    i--
-}
+for (i in 10 downTo 1) show(i)''','It reads like English, and it works.',['<code>downTo</code> is an ordinary function in Kotlin. We ran it.','The trap is <code>10..1</code>: that\'s an empty range, and the loop never runs.'],['Kotlin docs: Progressions',K_+'ranges.html'],'downTo counts backwards'),
q('fine','A price tag','Return the result of if','','''
 fun price(age: Int): Int {
-    var p = 0
-    if (age < 18) p = 5 else p = 10
-    return p
+    return if (age < 18) 5 else 10
 }''','if gives back a value.',['Kotlin has no <code>?:</code> for conditions because <code>if</code> already does it. <code>when</code> and <code>try</code> can do it too.'],['Kotlin docs: If expression',K_+'control-flow.html#if-expression'],'if can return a value'),
]
W_='https://docs.swift.org/swift-book/documentation/the-swift-programming-language/'
A_='https://developer.apple.com/documentation/'
S['swift']['rounds']+=[
q('bad','A sign-up form','Read the age','The keyboard only shows digits.','''
+let age = Int(ageField.text!)!«
 if age < 18 { showError() }''','Leave it empty, and the app closes.',['The first <code>!</code> is fine here, but the second isn\'t: an empty text is no number, so you force open a nil.','People can also paste letters. We tried "12a" and it crashed. Use <code>guard let</code>.'],['The Swift book: Optionals',W_+'thebasics/'],'Crashed on an empty field'),
q('bad','A photo app','Show the first photo','','''
 func cover(of album: Album) -> Photo {
+    return album.photos[0]«
 }''','New albums crash the app.',['Every album starts out empty, and there\'s no photo 0 in it. Swift stops the program right there. We ran it.','<code>album.photos.first</code> gives you nil instead.'],['The Swift book: Collection types',W_+'collectiontypes/'],'Empty albums crashed'),
q('bad','A download screen','Show the progress in percent','','''
 func percent(_ done: Int, of total: Int) -> Double {
+    return Double(done / total) * 100«
 }''','0%, 0%, 0%, done.',['The division happens first, between two Ints, so 1 of 4 is 0. Turning that into a Double is too late.','We got 0.0. Convert first: <code>Double(done) / Double(total) * 100</code>.'],['The Swift book: Basic operators',W_+'basicoperators/'],'Stuck at zero percent'),
q('bad','A shopping cart','Add the free gift to a copy','The customer\'s own cart must stay as it is.','''
 class Cart { var items: [Item] = [] }
 
 func withGift(_ cart: Cart) -> Cart {
+    let copy = cart«
     copy.items.append(gift)
     return copy
 }''','There is no copy.',['Cart is a class, so <code>copy</code> is just a second name for the same cart. The customer has the gift now.','We ran it: both had two items. If Cart were a struct, this would be right.'],['The Swift book: Classes are reference types',W_+'classesandstructures/'],'Two names, one cart'),
q('bad','A playlist','Go through all the songs','','''
+for i in 0...songs.count {«
     show(songs[i])
 }''','It crashes after the last song.',['Three dots include the end, so it asks for one song too many. We ran it.','Use <code>0..&lt;songs.count</code>, or simply <code>for song in songs</code>.'],['The Swift book: Range operators',W_+'basicoperators/#Range-Operators'],'One step too far'),
q('bad','A notes app','Save the note','No need for do and catch.','''
 func save(_ note: Data) {
+    try? note.write(to: fileURL)«
     showMessage("Saved")
 }''','It always says "Saved".',['<code>try?</code> turns every error into nil and says nothing. The disk can be full, and the user still sees "Saved".','We wrote to a folder that doesn\'t exist: no error, no file.'],['The Swift book: Error handling',W_+'errorhandling/'],'Said Saved when it wasn\'t'),
q('bad','A photo editor','Make sure this runs on the main thread','sync, so it\'s finished before we go on.','''
 func refresh() {
+    DispatchQueue.main.sync {«
         imageView.image = edited
     }
 }''','Called from the main thread, the app dies.',['The main thread waits for itself to finish. It never will, and the system stops the app. We ran it.','Use <code>async</code>, or mark the function <code>@MainActor</code>.'],['Apple: DispatchQueue',A_+'dispatch/dispatchqueue'],'Waited for itself'),
q('bad','A reading app','Use size 16 if nothing is saved yet','','''
+let saved = UserDefaults.standard.integer(forKey: "size")«
+let size: Int? = saved
 label.font = .systemFont(ofSize: CGFloat(size ?? 16))''','New users get size 0.',['If nothing is saved, <code>integer(forKey:)</code> gives 0, not nil. So the 16 is never used.','We checked: 0. Use <code>object(forKey:) as? Int</code>, or register a default value.'],['Apple: UserDefaults integer(forKey:)',A_+'foundation/userdefaults/integer(forkey:)'],'Text of size zero'),
q('bad','A document viewer','List the page numbers','','''
 func pageNumbers(_ pages: Int) -> [String] {
+    return (1...pages).map { "Page \\($0)" }«
 }''','An empty document crashes the app.',['With 0 pages, it becomes <code>1...0</code>, and Swift doesn\'t allow a range that ends before it starts. We ran it.','It isn\'t treated as empty, it\'s a crash. Check for 0 first.'],['The Swift book: Closed range operator',W_+'basicoperators/#Closed-Range-Operator'],'Zero pages crashed it'),
q('fine','A reaction button','Allow exactly one character','People can pick a family emoji.','''
 func isValid(_ text: String) -> Bool {
+    return text.count == 1
 }''','Swift counts what people see.',['The family emoji is made of several parts, but Swift counts it as one character. We ran it and got 1.','In many other languages you\'d get 7, 8 or 11.'],['The Swift book: Counting characters',W_+'stringsandcharacters/#Counting-Characters'],'One emoji is one character'),
q('fine','A profile page','Shorter way to unwrap the name','','''
-if let name = name {
+if let name {
     label.text = name
 }''','Not a typo.',['Since Swift 5.7 you can leave out the second half. Inside, <code>name</code> is no longer optional. We ran it.'],['The Swift book: Optional binding',W_+'thebasics/#Optional-Binding'],'if let name is enough'),
q('fine','A game','Remove the break lines from the switch','','''
 switch level {
 case 1:
     speed = 5
-    break
 case 2:
     speed = 8
-    break
 default:
     speed = 10
-    break
 }''','Swift stops by itself.',['Each case ends where the next begins. We ran it, and only one ran.','If you want the old behaviour, you have to ask for it with <code>fallthrough</code>.'],['The Swift book: No implicit fallthrough',W_+'controlflow/#No-Implicit-Fallthrough'],'No break needed'),
q('fine','An import tool','Turn the texts into numbers and skip the bad ones','','''
-var numbers: [Int] = []
-for t in texts {
-    if let n = Int(t) { numbers.append(n) }
-}
+let numbers = texts.compactMap { Int($0) }''','compactMap drops the failures.',['We gave it "1", "x" and "3", and got 1 and 3.','Fair question for a review: should the user be told that something was skipped?'],['Apple: compactMap',A_+'swift/sequence/compactmap(_:)'],'compactMap skips nil'),
q('fine','A price helper','Remove the return','','''
 func total(_ price: Int, _ count: Int) -> Int {
-    return price * count
+    price * count
 }''','One line returns itself.',['If the body is a single expression, Swift returns it. That\'s been so since version 5.1.','Add a second line, and you need the return again. The compiler tells you.'],['The Swift book: Functions',W_+'functions/#Functions-With-an-Implicit-Return'],'No return needed'),
q('fine','A score board','Use 0 if there are no scores','','''
-var top = 0
-if !scores.isEmpty { top = scores[0] }
+let top = scores.first ?? 0''','Safe with an empty list.',['<code>first</code> is nil when the list is empty, and then <code>??</code> gives 0. We ran it.'],['The Swift book: Nil-coalescing operator',W_+'basicoperators/#Nil-Coalescing-Operator'],'first ?? 0 is safe'),
]
F_='https://api.flutter.dev/flutter/'
S['flutter']['rounds']+=[
q('bad','A shop page','Put the list under the title','','''
 Column(
   children: [
     Text("Products"),
+    ListView(children: products),«
   ],
 )''','An error instead of a page.',['The list wants to be as tall as it can, and the column lets it. Neither gives a height, so Flutter gives up.','We ran it and got errors. Wrap the list in <code>Expanded</code>.'],['Flutter docs: Common errors','https://docs.flutter.dev/testing/common-errors'],'A list with no height'),
q('bad','A notes app','Tell the user if saving fails','','''
 void onSave() {
   try {
+    save(note);   // Future<void> save(...)«
   } catch (e) {
     showError(e);
   }
 }''','The error never gets there.',['Without <code>await</code>, the try block is over long before saving fails.','We ran it: no message, but an unhandled exception a moment later. Make it <code>async</code> and await it.'],['Dart docs: Handling errors','https://dart.dev/libraries/async/async-await#handling-errors'],'Nobody caught the error'),
q('bad','A booking app','Make it the last day of the month','31 always works, right?','''
 DateTime lastDay(int year, int month) {
+  return DateTime(year, month, 31);«
 }''','In February you get 3 March.',['Dart doesn\'t complain about 31 February. It counts on into March. We ran it for 2026.','The trick is day 0 of the next month: <code>DateTime(year, month + 1, 0)</code>.'],['Dart docs: DateTime','https://api.dart.dev/dart-core/DateTime-class.html'],'February ended in March'),
q('bad','A quantity field','Read the number the user typed','','''
 onChanged: (text) {
+  final n = int.parse(text);«
   setState(() => quantity = n);
 }''','Clear the field, and it throws.',['An empty text isn\'t a number, and <code>int.parse</code> throws a FormatException. This runs on every key press.','<code>int.tryParse(text) ?? 0</code> keeps calm. We ran it with "12a".'],['Dart docs: int.tryParse','https://api.dart.dev/dart-core/int/tryParse.html'],'An empty field threw an error'),
q('bad','A counter','Count the taps','','''
+class Counter extends StatelessWidget {«
   int count = 0;
 
   Widget build(BuildContext context) => TextButton(
+    onPressed: () => count++,‹
     child: Text("$count"),
   );
 }''','It always shows 0.',['The number goes up, but nobody tells Flutter to draw again.','We tapped it and it still said 0. It needs a StatefulWidget and <code>setState</code>.'],['Flutter docs: StatefulWidget',F_+'widgets/StatefulWidget-class.html'],'Counted in secret','Yes: it counts, and nothing redraws.'),
q('bad','A newsletter','Send them all, then say it\'s done','','''
+users.forEach((u) async {«
+  await sendEmail(u);‹
+});
 showMessage("All sent");''','It says "All sent" before the first one goes out.',['<code>forEach</code> doesn\'t wait for async functions. It starts them and moves on.','We ran it, and "all sent" came first. Use a normal <code>for</code> loop with await.'],['Dart docs: Asynchronous programming','https://dart.dev/libraries/async/async-await'],'Said done before it was','That await works. The trouble is that nobody waits for it.'),
q('bad','A loading animation','Remove the empty-looking dispose','It\'s only clean-up.','''
 class _SpinnerState extends State<Spinner>
     with SingleTickerProviderStateMixin {
   late final spin = AnimationController(vsync: this);
 
-  @override«
-  void dispose() {
-    spin.dispose();‹
-    super.dispose();
-  }
 }''','The animation runs on after the page is gone.',['The controller keeps ticking for a widget that no longer exists.','We ran it without: "was disposed with an active Ticker". Whatever you create in a State, dispose of it there.'],['Flutter docs: AnimationController',F_+'animation/AnimationController-class.html'],'The animation never stopped','Exactly, that was the line that mattered.'),
q('bad','A message list','Show an icon next to the message','','''
 Row(
   children: [
     Icon(Icons.mail),
+    Text(message),«
   ],
 )''','Long messages run off the screen.',['A Row lets its children be as wide as they like, so the text doesn\'t wrap. You see yellow and black stripes.','We ran it with a long text and it overflowed. With <code>Expanded</code> around the text it was fine.'],['Flutter docs: Row',F_+'widgets/Row-class.html'],'Ran off the screen'),
q('bad','A to-do app','Keep a copy so we can undo','','''
+final before = tasks;«
 tasks.removeLast();
 
 void undo() => setState(() => tasks = before);''','Undo does nothing.',['That\'s not a copy, it\'s the same list with a second name. Remove from one, and it\'s gone from both.','We ran it. Use <code>[...tasks]</code> or <code>tasks.toList()</code>.'],['Dart docs: Lists','https://dart.dev/language/collections#lists'],'Undo had nothing to undo'),
q('fine','A profile page','Set a name if there isn\'t one','','''
-if (name == null) {
-  name = "Guest";
-}
+name ??= "Guest";''','Same thing, shorter.',['It only assigns when the variable is null. We ran it.'],['Dart docs: Assignment operators','https://dart.dev/language/operators#assignment-operators'],'??= is fine'),
q('fine','A shop page','Show the sale banner only when there\'s a sale','','''
 children: [
   Header(),
-  isSale ? SaleBanner() : Container(),
+  if (isSale) SaleBanner(),
   ProductList(),
 ]''','Yes, if works inside a list.',['When it\'s false, nothing is added at all, not even an empty box. We ran it.'],['Dart docs: Control-flow operators','https://dart.dev/language/collections#control-flow-operators'],'if inside a list works'),
q('fine','A menu','Add the extra items to the list','','''
 children: [
   HomeButton(),
-  extraButtons[0],
-  extraButtons[1],
+  ...extraButtons,
   LogoutButton(),
 ]''','Three dots unpack the list.',['Each item is put in as if you\'d written it there. We ran it.','The old line also crashed whenever there weren\'t two of them.'],['Dart docs: Spread operators','https://dart.dev/language/collections#spread-operators'],'... unpacks a list'),
q('fine','A counter','Call setState with nothing in it','The change is made just before.','''
 void add() {
   count++;
+  setState(() {});
 }''','It looks lazy, but it works.',['<code>setState</code> only says "draw me again". It doesn\'t look at what changed. We ran it, and the new number showed.','Putting the change inside is still nicer, because it shows what the redraw is for.'],['Flutter docs: setState',F_+'widgets/State/setState.html'],'An empty setState still redraws'),
q('fine','A to-do list','Give each row a key','','''
 ListView(
   children: [
     for (final t in tasks)
-      TaskRow(task: t),
+      TaskRow(key: ValueKey(t.id), task: t),
   ],
 )''','Right, and worth doing.',['Without keys, Flutter matches rows by their position. Remove the first, and its checkbox or typed text can end up on the next one.','This one comes from the documentation.'],['Flutter docs: When to use keys',F_+'foundation/Key-class.html'],'Keys keep rows apart'),
q('fine','An about page','Add const everywhere','The editor suggested it.','''
-return Padding(
-  padding: EdgeInsets.all(16),
-  child: Text("Version 1"),
+return const Padding(
+  padding: EdgeInsets.all(16),
+  child: Text("Version 1"),
 );''','Listen to the editor.',['A const widget is built once and used again, so Flutter can skip it when the page redraws.','If something inside can change, it won\'t compile. So you can\'t get it wrong.'],['Flutter docs: Performance best practices','https://docs.flutter.dev/perf/best-practices'],'const is safe'),
]
SP='https://docs.spring.io/spring-framework/reference/'
SS='https://docs.spring.io/spring-security/reference/'
S['spring']['rounds']+=[
q('bad','A money transfer','Hide the inner method','Nobody outside needs it, so I made it private.','''
 @Service
 class Transfers {
     public void run(Transfer t) { move(t); }
 
     @Transactional
-    public void move(Transfer t) { ... }
+    private void move(Transfer t) { ... }«
 }''','The annotation is just decoration.',['Spring can\'t wrap a private method, so there\'s no transaction, and it doesn\'t say so.','We looked inside while it ran: no transaction. It was already broken before, too, because <code>run</code> calls it from inside the class. Put the annotation on <code>run</code>.'],['Spring docs: Method visibility and @Transactional',SP+'data-access/transaction/declarative/annotations.html'],'Private, so no transaction'),
q('bad','A web shop','Keep the shopping cart in a service','','''
 @Service
 class Cart {
+    private final List<Item> items = new ArrayList<>();«
 
     public void add(Item item) { items.add(item); }
     public List<Item> all() { return items; }
 }''','Everybody shares one cart.',['Spring makes one Cart for the whole app, not one per visitor.','Ann added tea and Bob added milk. Bob\'s cart had both. Keep it in the session or in the database.'],['Spring docs: Bean scopes',SP+'core/beans/factory-scopes.html'],'One cart for all customers'),
q('bad','A mail client','Read the timeout from the settings','','''
 @Component
 class MailClient {
+    @Value("${mail.timeout}") private int timeout;‹
     private final Connection connection;
 
     MailClient() {
+        connection = new Connection(timeout);«
     }
 }''','The timeout is always 0.',['Spring can only fill in fields once the object exists, and the constructor runs before that.','We printed it: 0 in the constructor, 30 afterwards. Make it a constructor parameter.'],['Spring docs: Using @Value',SP+'core/beans/annotation-config/value-annotations.html'],'Zero in the constructor','Right field. It\'s simply not filled in yet when the constructor uses it.'),
q('bad','An online service','Let the monitoring tool in','It can\'t log in, so I opened its pages.','''
 http.authorizeHttpRequests(a -> a
+    .requestMatchers("/actuator/**").permitAll()«
     .anyRequest().authenticated());
 
 # application.properties
+management.endpoints.web.exposure.include=*‹''','Anyone can download your app\'s memory.',['With everything exposed, these pages include settings, logs and a full memory dump, passwords and all.','Open only <code>/actuator/health</code>, and expose only what you use. This one comes from the documentation.'],['Spring Boot docs: Actuator security','https://docs.spring.io/spring-boot/reference/actuator/endpoints.html'],'Published the memory dump','Yes, those two lines together are the problem.'),
q('bad','A sign-up page','Store passwords as SHA-256','Never store them as plain text.','''
 String store(String password) {
+    return sha256(password);«
 }''','Better than plain text, and still not good.',['SHA-256 is made to be fast. After a leak, attackers can try billions of guesses a second.','It also gives the same result for the same password, so they crack one and get everyone who used it. Use Spring\'s <code>PasswordEncoder</code> with bcrypt.'],['Spring Security docs: Password storage',SS+'features/authentication/password-storage.html'],'Too fast to be safe'),
q('bad','A news page','Cache the top stories','','''
 @Cacheable("top")
 public List<Story> top() { return stories.findTop(); }
 
 // in the controller
 List<Story> list = news.top();
+list.add(0, advert);«''','One more advert on every visit.',['The in-memory cache hands out the list itself, not a copy. Whatever you add stays in there for everyone.','We added one thing, asked again, and it was still there. Copy it first, or return <code>List.copyOf(...)</code>.'],['Spring docs: Cache abstraction',SP+'integration/cache/annotations.html'],'Kept adding adverts'),
q('bad','A newsletter','Send it every Monday at nine','We run two servers, so it\'s safe if one goes down.','''
 @Component
 class Newsletter {
+    @Scheduled(cron = "0 0 9 * * MON")«
     void send() { mail.sendToAll(weekly()); }
 }''','Everybody gets it twice.',['Each server has its own clock and its own scheduler, and neither knows about the other.','Let one of them take a lock in the database first. ShedLock is a small library for exactly that.'],['Spring docs: Task scheduling',SP+'integration/scheduling.html'],'Sent the newsletter twice'),
q('bad','A web app with login cookies','Fix the CORS error','Now the front end can reach us from anywhere.','''
 registry.addMapping("/**")
+    .allowedOriginPatterns("*")«
+    .allowCredentials(true);‹''','Any website can act as your logged-in user.',['Together these say: every site may call us, and the browser should send the login cookie along.','Spring refuses <code>allowedOrigins("*")</code> with credentials for that reason. The patterns version gets around it. List your own addresses.'],['Spring docs: CORS',SP+'web/webmvc-cors.html'],'Trusted every website','Yes, it\'s the two together.'),
q('bad','An order page','Show one order','Only logged-in users can get here.','''
 @GetMapping("/orders/{id}")
 Order one(@PathVariable Long id) {
+    return orders.findById(id).orElseThrow();«
 }''','Change the number, see someone else\'s order.',['Being logged in isn\'t the same as being allowed. Nothing checks whose order it is.','It\'s one of the most common holes in real apps. Use <code>findByIdAndOwner(id, user)</code>.'],['OWASP: Insecure direct object references','https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html'],'Showed other people\'s orders'),
q('fine','A login service','Compare passwords with matches','The hash is different every time.','''
-return encoder.encode(input).equals(user.getHash());
+return encoder.matches(input, user.getHash());''','The old line could never work.',['bcrypt adds something random each time, so the same password gives a different hash. We ran it: not equal, but <code>matches</code> said true.','matches reads the random part back out of the stored hash.'],['Spring Security docs: BCryptPasswordEncoder',SS+'features/authentication/password-storage.html'],'matches is the right way'),
q('fine','A product API','Return 404 when it isn\'t there','','''
 @GetMapping("/products/{id}")
 ResponseEntity<Product> one(@PathVariable Long id) {
-    Product p = products.findById(id).orElse(null);
-    if (p == null) return ResponseEntity.notFound().build();
-    return ResponseEntity.ok(p);
+    return ResponseEntity.of(products.findById(id));
 }''','One line does both.',['<code>ResponseEntity.of</code> takes an Optional: 200 with the content, or 404 when it\'s empty. We called both.'],['Spring docs: ResponseEntity.of','https://docs.spring.io/spring-framework/docs/current/javadoc-api/org/springframework/http/ResponseEntity.html'],'Empty becomes 404'),
q('fine','A checkout','Collect all the rules automatically','','''
 @Service
 class RuleCheck {
     private final List<Rule> rules;
 
-    RuleCheck(AgeRule a, StockRule s) {
-        this.rules = List.of(a, s);
-    }
+    RuleCheck(List<Rule> rules) { this.rules = rules; }
 }''','Spring fills the list for you.',['Ask for a list, and you get every bean of that type. We had two rules, and got two.','A new rule is included as soon as it\'s a component. If the order matters, add <code>@Order</code>.'],['Spring docs: Using @Autowired with collections',SP+'core/beans/annotation-config/autowired.html'],'A list of all rules'),
q('fine','A report page','Mark the method as read-only','','''
+@Transactional(readOnly = true)
 public List<Order> lastMonth() {
     return orders.findSince(monthAgo());
 }''','A small gain, and no harm.',['Hibernate skips checking the loaded objects for changes, and some databases can use a cheaper mode.','It\'s a hint, not a lock. Don\'t count on it to stop a write.'],['Spring docs: @Transactional settings',SP+'data-access/transaction/declarative/annotations.html'],'readOnly is a fair hint'),
q('fine','A settings class','Turn it into a record','','''
 @ConfigurationProperties("mail")
-public class MailSettings {
-    private String host;
-    private int port;
-    // getters and setters, 20 lines
-}
+public record MailSettings(String host, int port) {}''','Works without a single setter.',['Spring Boot fills it in through the constructor. The settings can\'t be changed afterwards, which is what you want.','You still have to register it, as before. This one comes from the documentation.'],['Spring Boot docs: Type-safe configuration','https://docs.spring.io/spring-boot/reference/features/external-config.html'],'Records work for settings'),
q('fine','A user API','Check the role on the method itself','','''
 @Configuration
+@EnableMethodSecurity
 class SecurityConfig { ... }
 
 @Service
 class Users {
+    @PreAuthorize("hasRole('ADMIN')")
     public void delete(Long id) { ... }
 }''','Good, and safer than addresses alone.',['The check now runs no matter which page or job calls the method.','Both halves are needed. Without <code>@EnableMethodSecurity</code>, the other line does nothing. This one comes from the documentation.'],['Spring Security docs: Method security',SS+'servlet/authorization/method-security.html'],'Method checks are good'),
]
VM='https://vladmihalcea.com/'
S['jpa']['rounds']+=[
q('bad','A staff list','Fix the LazyInitializationException','Load the department together with the employee.','''
 @Entity
 class Employee {
-    @ManyToOne(fetch = FetchType.LAZY)
+    @ManyToOne(fetch = FetchType.EAGER)«
     Department department;
 }''','The error is gone. So is the speed.',['Now every query for employees loads departments too, everywhere, needed or not. And often one by one.','We loaded 4 employees and counted 5 queries. Keep it lazy, and use a <code>join fetch</code> where you need it.'],['Vlad Mihalcea: Eager fetching is a code smell',VM+'eager-fetching-is-a-code-smell/'],'Loaded everything, always'),
q('bad','An order system','Add a status between NEW and PAID','','''
-enum Status { NEW, PAID }
+enum Status { NEW, WAITING, PAID }«
 
 @Entity
 class Order {
     Status status;‹
 }''','Every paid order is now waiting.',['By default the database stores the position, not the name. PAID was 1, and now 1 means WAITING.','We looked in the table, and it said 1. Use <code>@Enumerated(EnumType.STRING)</code>, before you need it.'],['Jakarta Persistence rules: Enumerated','https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2'],'Paid orders were waiting again','That\'s the cause. It\'s stored as a number.'),
q('bad','A dashboard','Show the number of customers','','''
 long customerCount() {
+    return customers.findAll().size();«
 }''','It loads every customer to count them.',['With ten customers you don\'t notice. With a million, the server runs out of memory for the sake of one number.','<code>customers.count()</code> asks the database, and gets one number back.'],['Spring Data JPA docs: CrudRepository','https://docs.spring.io/spring-data/commons/docs/current/api/org/springframework/data/repository/CrudRepository.html'],'Loaded a million to count them'),
q('bad','A search box','Search customers by name','','''
 List<Customer> search(String name) {
     return em.createQuery(
+        "from Customer c where c.name = '" + name + "'",«
         Customer.class).getResultList();
 }''','The right search text returns everyone.',['It isn\'t SQL, but the hole is the same: what the user types becomes part of the query.','We searched for <code>x\' or \'1\'=\'1</code> and got every row. Use <code>:name</code> and <code>setParameter</code>.'],['OWASP: Query parameterization','https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html'],'Handed out all customers'),
q('bad','A new server','Let Hibernate create the tables','So nobody has to run scripts by hand.','''
 # application.properties
+spring.jpa.hibernate.ddl-auto=create«''','Every restart empties the database.',['<code>create</code> doesn\'t mean "if they\'re missing". It drops the tables and makes new ones, each time the app starts.','Fine for tests. For real data, use Flyway or Liquibase, and set this to <code>validate</code>.'],['Spring Boot docs: Database initialization','https://docs.spring.io/spring-boot/how-to/data-initialization.html'],'Deleted everything on restart'),
q('bad','A price update','Raise all prices, then show one','','''
 @Modifying
 @Query("update Product p set p.price = p.price * 1.1")
 void raiseAll();
 
 @Transactional
 public Product raiseAndShow(Long id) {
     Product p = products.findById(id).get();
     products.raiseAll();
+    return products.findById(id).get();«
 }''','It shows the old price.',['The update goes straight to the database. Hibernate still has the product in memory, and gives you that one.','We ran it and got the old value. Use <code>@Modifying(clearAutomatically = true)</code>.'],['Spring Data JPA docs: Modifying queries','https://docs.spring.io/spring-data/jpa/reference/jpa/query-methods.html'],'Showed the old price'),
q('bad','A blog','Add a comment to a post','','''
 @OneToMany(mappedBy = "post", cascade = ALL)
 List<Comment> comments;
 
 void addComment(Post post, Comment comment) {
+    post.getComments().add(comment);«
     posts.save(post);
 }''','The comment is saved, but belongs to nobody.',['<code>mappedBy</code> means the other side is in charge. Only <code>comment.setPost(post)</code> fills in the column.','We looked in the table: the row was there, and its post was null. Set both sides.'],['Vlad Mihalcea: One-to-many',VM+'the-best-way-to-map-a-onetomany-association-with-jpa-and-hibernate/'],'Comments without a post'),
q('bad','A library','Add toString to help with logging','','''
 class Author {
     @OneToMany(mappedBy = "author") List<Book> books;
+    public String toString() { return "Author " + books; }«
 }
 class Book {
     @ManyToOne Author author;
+    public String toString() { return "Book " + author; }‹
 }''','One log line brings it down.',['The author prints the books, each book prints its author, who prints the books.','We ran it and got a StackOverflowError. Leave the relations out. Lombok\'s <code>@Data</code> does this to you as well.'],['Vlad Mihalcea: toString with JPA',VM+'the-best-way-to-implement-equals-hashcode-and-tostring-with-jpa-and-hibernate/'],'Printed itself forever','Either one. Together they go round in circles.'),
q('bad','A recipe editor','Replace the ingredients with the new ones','','''
 @OneToMany(cascade = ALL, orphanRemoval = true)
 List<Ingredient> ingredients;
 
 void update(Recipe r, List<Ingredient> fresh) {
+    r.setIngredients(fresh);«
 }''','Hibernate throws an exception.',['It watches that exact list to know what to delete. Swap in another one, and it has lost track.','We ran it: "A collection with orphan deletion was no longer referenced". Use <code>clear()</code> and <code>addAll(fresh)</code> on the old list.'],['Jakarta Persistence rules: OneToMany','https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2'],'Swapped the list it was watching'),
q('fine','A ticket office','Stop two people from overwriting each other','','''
 @Entity
 class Ticket {
     @Id Long id;
+    @Version int version;
     String owner;
 }''','One line, real protection.',['Hibernate checks the number on every save, and raises it. If someone was faster, your save fails instead of erasing theirs.','We changed the same row twice, and the second one was refused. You still have to tell the user kindly.'],['Vlad Mihalcea: Optimistic locking',VM+'optimistic-locking-version-property-jpa-hibernate/'],'@Version protects updates'),
q('fine','A sign-up form','Check if the email is taken','','''
-return users.findByEmail(email).isPresent();
+return users.existsByEmail(email);''','Same answer, less work.',['It asks "is there one?" without loading the user. Spring makes the query from the name. We ran it.','Two people can still sign up at the same second, so you need a unique rule in the database too.'],['Spring Data JPA docs: Query methods','https://docs.spring.io/spring-data/jpa/reference/jpa/query-methods.html'],'existsBy is enough'),
q('fine','A customer entity','Make the empty constructor protected','Only Hibernate needs it.','''
 @Entity
 class Customer {
-    public Customer() {}
+    protected Customer() {}
 
     public Customer(String name) { this.name = name; }
 }''','Hibernate can still use it.',['The rules say public or protected. So the rest of your code has to give a name.','Private is outside the rules, even if it sometimes works.'],['Jakarta Persistence rules: The entity class','https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2'],'protected is allowed'),
q('fine','An author list','Load authors and books in one query','','''
-List<Author> findAll();
+@Query("select distinct a from Author a join fetch a.books")
+List<Author> withBooks();''','That\'s the cure for too many queries.',['Everything comes back in one go. We counted: 1 query.','Two things to know: authors without books are left out, unless you write <code>left join fetch</code>. And don\'t combine it with paging.'],['Vlad Mihalcea: The N+1 query problem',VM+'n-plus-1-query-problem/'],'join fetch does it in one'),
q('fine','A drop-down list','Load only the names','','''
+interface NameOnly { String getName(); }
 
 interface Customers extends JpaRepository<Customer, Long> {
+    List<NameOnly> findByActiveTrue();
 }''','An interface nobody implements, and it works.',['Spring makes the class for you, and only reads the columns you asked for. We ran one like it.','Good for lists. For changing things, load the real entity.'],['Spring Data JPA docs: Projections','https://docs.spring.io/spring-data/jpa/reference/repositories/projections.html'],'Projections are real'),
q('fine','An invoice','Make the customer load only when needed','','''
 @Entity
 class Invoice {
-    @ManyToOne
+    @ManyToOne(fetch = FetchType.LAZY)
     Customer customer;
 }''','A good habit.',['Without it, <code>@ManyToOne</code> always loads the other side, whether you use it or not.','You may now see a LazyInitializationException somewhere. That\'s the spot where you should ask for the customer in the query.'],['Vlad Mihalcea: Eager fetching is a code smell',VM+'eager-fetching-is-a-code-smell/'],'LAZY is the better default'),
]
