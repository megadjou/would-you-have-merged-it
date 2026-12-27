import json,re
S={}
def st(i,name,intro,*r):S[i]=dict(id=i,name=name,intro=intro,rounds=list(r))
def q(kind,when,title,why,code,head,told,src,short,near=None):
    lines=[]
    for l in code.strip('\n').split('\n'):
        tag=None
        if l.endswith('«'):tag='x';l=l[:-1].rstrip()
        elif l.endswith('‹'):tag='x2';l=l[:-1].rstrip()
        assert l[:1] in '+- ' ,(title,l)
        lines.append([l[:1] or ' ',l[1:]]+([tag] if tag else []))
    assert (kind=='bad')==any(len(l)>2 and l[2]=='x' for l in lines),title
    d=dict(kind=kind,when=when,title=title,why=why,code=lines,head=head,told=told,src=src,short=short)
    if near:d['near']=near
    elif any(len(l)>2 and l[2]=='x2' for l in lines):raise Exception(title)
    return d
EX='Everyday code. We wrote these examples ourselves, but the traps are real.'
st('java','Java',EX+' The search one is a true story.',
q('bad','A standard library, 1990s','Add a fast search for sorted arrays','Cut the array in half each time. Straight from a famous programming book.','''
+static int find(int[] a, int key) {
+    int low = 0, high = a.length - 1;
+    while (low <= high) {
+        int mid = (low + high) / 2;«
+        if (a[mid] < key) low = mid + 1;
+        else if (a[mid] > key) high = mid - 1;
+        else return mid;
+    }
+    return -1;
+}''','It sat in Java itself for about nine years.',['With a huge array, <code>low + high</code> gets too big for an int and turns negative. We tried 1,200,000,000 + 1,300,000,000, and the "middle" came out as −897,483,648.','Joshua Bloch, who wrote Java\'s version, told the story himself in 2006. The bug had been in the book too. The fix is <code>low + (high - low) / 2</code>.'],['Joshua Bloch: Nearly all binary searches are broken','https://research.google/blog/extra-extra-read-all-about-it-nearly-all-binary-searches-and-mergesorts-are-broken/'],'Overflowed on huge arrays'),
q('fine','A web shop','Remove StringBuilder from the order message','One line is easier to read than five.','''
-    StringBuilder sb = new StringBuilder();
-    sb.append("Order ").append(id);
-    sb.append(" for ").append(name);
-    return sb.toString();
+    return "Order " + id + " for " + name;''','It\'s fine. Often it\'s even better.',['The old advice "never join strings with +" is about loops. In one expression the compiler builds the string in one go, and since Java 9 it can do that better than your StringBuilder.','In a loop, the old advice still holds.'],['JEP 280: how Java joins strings','https://openjdk.org/jeps/280'],'Joining strings with + is fine'),
q('bad','A ticket office','Let people cancel a ticket','Takes the list of ticket numbers and removes the one that was cancelled.','''
 void cancel(List<Integer> tickets, int ticket) {
+    tickets.remove(ticket);«
 }''','It cancels somebody else\'s ticket.',['A list has two remove methods. Given an <code>int</code>, Java picks the one that means "remove what\'s at this position".','We cancelled ticket 3 in [3, 7, 9, 1]. Ticket 3 stayed, and ticket 1 was gone. You need <code>tickets.remove(Integer.valueOf(ticket))</code>.'],['Java docs: List.remove(int)','https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html'],'Cancelled the wrong ticket'),
q('bad','A busy web server','Stop creating a new date formatter every time','Creating one on every request is wasteful. Now everybody shares one.','''
+private static final SimpleDateFormat DAY =«
+        new SimpleDateFormat("yyyy-MM-dd");‹
 
 String format(Date d) {
-    return new SimpleDateFormat("yyyy-MM-dd").format(d);
+    return DAY.format(d);
 }''','Dates start mixing between users.',['SimpleDateFormat keeps its work in progress inside itself, so two requests at once scramble each other.','We used one from 8 threads with a single correct date, and got hundreds of different wrong answers and errors. <code>DateTimeFormatter</code> is safe to share.'],['Java docs: SimpleDateFormat, Synchronization','https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/text/SimpleDateFormat.html'],'Mixed up dates between users','That\'s the one. You found it.'),
q('fine','A plugin system','Use null as the key for the default handler','If no type matches, look up null and use that handler.','''
 Map<String, Handler> handlers = new HashMap<>();
+handlers.put(null, defaultHandler);
 
 Handler find(String type) {
     Handler h = handlers.get(type);
+    return h != null ? h : handlers.get(null);
 }''','Ugly, but it works.',['HashMap allows one null key. It\'s in the documentation, and we ran it.','Don\'t switch to ConcurrentHashMap or <code>Map.of</code> later, though. Those refuse null, and this line would crash.'],['Java docs: HashMap','https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html'],'A null key is allowed'))
st('spring','Spring and Spring Security',EX+' We ran them, except where the answer says it comes from the documentation.',
q('bad','An order import','Save each order in its own transaction','If one order fails, only that one is undone.','''
 @Service
 class OrderImport {
     public void importAll(List<Order> orders) {
+        orders.forEach(o -> importOne(o));«
     }
 
+    @Transactional‹
+    public void importOne(Order o) { ... }
 }''','There is no transaction at all.',['Spring adds the transaction in a wrapper around your class. A method calling another method in the same class never goes through the wrapper.','We checked inside the method. Called from outside: transaction on. Called from <code>importAll</code>: off. No warning, no error.'],['Spring docs: Using @Transactional','https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html'],'The transaction never started','Yes, this is about that annotation. It does nothing here.'),
q('fine','A new service','Remove @Autowired from the constructor','It\'s noise.','''
 @Service
 class InvoiceService {
     private final Invoices invoices;
 
-    @Autowired
     InvoiceService(Invoices invoices) {
         this.invoices = invoices;
     }
 }''','It works without it.',['If a class has just one constructor, Spring uses it. That\'s been true since version 4.3.','With two constructors you have to point at one again.'],['Spring docs: Using @Autowired','https://docs.spring.io/spring-framework/reference/core/beans/annotation-config/autowired.html'],'Not needed with one constructor'),
q('bad','An API with an admin area','Lock down the admin endpoints','The API is public, and admin needs the ADMIN role.','''
 http.authorizeHttpRequests(a -> a
     .requestMatchers("/api/**").permitAll()«
+    .requestMatchers("/api/admin/**").hasRole("ADMIN")‹
     .anyRequest().authenticated());''','Anyone can open the admin area.',['Rules are read from top to bottom and the first match wins. <code>/api/admin/users</code> already matches <code>/api/**</code>, so the admin rule is never reached.','We called it signed out and got the full answer, status 200. Put the narrow rule first.'],['Spring Security docs: Authorize HTTP requests','https://docs.spring.io/spring-security/reference/servlet/authorization/authorize-http-requests.html'],'Left the admin area open','You looked at the right pair. The new rule is fine, but it comes too late.'),
q('fine','An API for a phone app','Turn off CSRF protection','There are no cookies and no login page. Every request carries a token in the Authorization header.','''
 http
+    .csrf(c -> c.disable())
     .sessionManagement(s -> s
         .sessionCreationPolicy(STATELESS))
     .oauth2ResourceServer(o -> o.jwt(withDefaults()));''','Scary line, right decision.',['This attack works because browsers attach cookies by themselves. Nothing attaches an Authorization header by itself, so there\'s nothing to steal a ride on.','If you ever put that token in a cookie, turn the protection back on.'],['Spring Security docs: When to use CSRF protection','https://docs.spring.io/spring-security/reference/features/exploits/csrf.html'],'No cookies, so no CSRF'),
q('bad','A payment service','Undo the payment if the bank is down','@Transactional takes care of it. If the call fails, everything is rolled back.','''
+@Transactional«
+public void pay(Order o) throws IOException {‹
+    payments.save(new Payment(o));
+    bank.charge(o);   // throws IOException
+}''','The payment is saved, and nobody was charged.',['By default Spring only rolls back for unchecked exceptions. IOException is a checked one, so Spring commits.','We ran it: the call failed and the row was still in the database. You need <code>@Transactional(rollbackFor = Exception.class)</code>.'],['Spring docs: Rolling back a declarative transaction','https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/rolling-back.html'],'Saved a payment that never happened','That\'s it: the kind of exception is the problem.'))
st('jpa','Hibernate and JPA',EX+' We ran them, except where the answer says it comes from the documentation.',
q('fine','Customer settings','Let customers change their name','Find the customer, set the new name, done.','''
+@Transactional
+public void rename(Long id, String name) {
+    Customer c = customers.findById(id).orElseThrow();
+    c.setName(name);
+}''','It saves, even without save().',['Inside a transaction Hibernate watches the objects it loaded, and writes any changes at the end.','We ran it and the new name was in the database. Take away <code>@Transactional</code> and nothing is saved.'],['Jakarta Persistence rules: Managed entities','https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2'],'Saved without calling save()'),
q('bad','A sales report','Count all items sold','Loop over the orders and add up their items.','''
+@Transactional(readOnly = true)
+public int itemsSold() {
+    int n = 0;
+    for (Order o : orders.findAll())‹
+        n += o.getItems().size();«
+    return n;
+}''','One extra query for every single order.',['The items aren\'t loaded with the orders, so each <code>getItems().size()</code> goes back to the database.','We had 5 orders and counted 6 queries. With 10,000 orders it\'s 10,001. On your laptop you\'d never notice. Ask the database to count instead.'],['Vlad Mihalcea: The N+1 query problem','https://vladmihalcea.com/n-plus-1-query-problem/'],'One query per order','Right place. The loop is innocent, but the line inside it isn\'t.'),
q('bad','A web shop','Save the customer together with the order','Saves us calling save() twice.','''
 @Entity
 class Order {
-    @ManyToOne
+    @ManyToOne(cascade = CascadeType.ALL)«
     Customer customer;
 }''','Deleting an order deletes the customer.',['ALL means all, and that includes delete. The order goes, and it takes its customer with it.','We deleted one order and went from 6 customers to 5. Use only <code>PERSIST</code>, or save the customer yourself.'],['Jakarta Persistence rules: Cascading','https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2'],'Deleted customers with their orders'),
q('fine','A comments section','Link a comment to its post without loading the post','We only have the post\'s id, and that\'s all we need.','''
 public void add(Long postId, String text) {
     Comment c = new Comment(text);
-    c.setPost(posts.findById(postId).orElseThrow());
+    c.setPost(posts.getReferenceById(postId));
     comments.save(c);
 }''','It works, and saves a query.',['This gives you a stand-in object that only knows its id. That\'s enough to fill in the foreign key. We counted: 0 queries for it.','If the post doesn\'t exist, a foreign key in the database will stop you. Without one, nothing will.'],['Spring Data JPA docs: JpaRepository','https://docs.spring.io/spring-data/jpa/docs/current/api/org/springframework/data/jpa/repository/JpaRepository.html'],'A reference is enough to link'),
q('bad','A tagging feature','Add equals and hashCode to Tag','Two tags are the same if they have the same id. My IDE generated it.','''
 @Entity
 class Tag {
     @Id @GeneratedValue Long id;
 
+    @Override public boolean equals(Object o) {
+        return o instanceof Tag t && Objects.equals(id, t.id);‹
+    }
+    @Override public int hashCode() {
+        return Objects.hash(id);«
+    }
 }''','Saved tags vanish from their own set.',['A new tag has no id yet. Put it in a HashSet, then save it: it gets an id, its hash changes, and the set looks in the wrong place.','We tried it. The same object, still in the set, and <code>set.contains(tag)</code> said false.'],['Vlad Mihalcea: equals and hashCode with JPA','https://vladmihalcea.com/the-best-way-to-implement-equals-hashcode-and-tostring-with-jpa-and-hibernate/'],'Tags got lost in their own set','Close enough. The id is the problem, because it changes when you save.'))
st('js','JavaScript',EX+' We ran them, except where the answer says it comes from the documentation.',
q('bad','A web shop','Show the cheapest product first','Sort the prices, take the first one.','''
 const prices = products.map(p => p.price);
+prices.sort();«
+const cheapest = prices[0];''','100 is cheaper than 20 now.',['Without a compare function, sort turns everything into text. We sorted [5, 100, 20] and got [100, 20, 5].','It works while all your prices have the same number of digits. That\'s why it passes the tests. You need <code>sort((a, b) => a - b)</code>.'],['MDN: Array.prototype.sort()','https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort'],'Sorted prices like words'),
q('fine','A form','Check for missing values with ==','Catches both null and undefined.','''
-if (value === null || value === undefined) {
+if (value == null) {
     showError("Please fill this in");
 }''','The one good use of ==.',['It\'s true for null and undefined and nothing else. We also tried 0, an empty string and false: all three get through.','Many strict teams allow exactly this one exception.'],['MDN: Equality (==)','https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Equality'],'== null is fine'),
q('bad','A photo uploader','Upload all photos, then say we\'re done','Wait for each upload before showing the message.','''
+photos.forEach(async photo => {«
+    await upload(photo);‹
+});
+showMessage("All photos uploaded");''','It says "done" before anything is uploaded.',['forEach ignores the promises it gets back. It starts all the uploads and moves on at once.','We ran it, and "done" was printed first. If an upload fails, nothing catches it either. Use <code>for...of</code> or <code>Promise.all</code>.'],['MDN: Array.prototype.forEach()','https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach'],'Said done before it was','That await works. The trouble is that nobody waits for it.'),
q('bad','A music player','Set a default volume','If the user hasn\'t chosen one, use 50.','''
 function start(settings) {
+    const volume = settings.volume || 50;«
     player.setVolume(volume);
 }''','You can\'t mute it.',['0 counts as "nothing" for <code>||</code>, so a user who chose silence gets 50.','<code>settings.volume ?? 50</code> only steps in for null and undefined.'],['MDN: Nullish coalescing (??)','https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing'],'Zero became 50'),
q('fine','A shopping cart','Empty the cart after checkout','Other parts of the page hold the same array, so I empty it instead of replacing it.','''
 const cart = [];
 
 function checkout() {
     pay(cart);
+    cart.length = 0;
 }''','Strange, but correct.',['In JavaScript you can set an array\'s length, and everything past it is gone. <code>const</code> only stops you replacing the array, not changing it.','We checked: everyone holding the same array sees it empty.'],['MDN: Array length','https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length'],'Setting length to 0 empties it'))
st('python','Python',EX+' We ran them, except where the answer says it comes from the documentation.',
q('bad','A shopping cart','Start with an empty cart if none is given','Saves the caller from passing one.','''
+def add(item, cart=[]):«
     cart.append(item)
     return cart''','Every customer shares one cart.',['The empty list is created once, when Python reads the function, not each time you call it.','We added "a" for one customer and "b" for the next. The second one got both. Use <code>cart=None</code> and create the list inside.'],['Python docs: Default argument values','https://docs.python.org/3/tutorial/controlflow.html#default-argument-values'],'Customers shared a cart'),
q('fine','A login check','Add an else to the for loop','If we go through everyone without finding the user, return an error.','''
 for user in users:
     if user.name == name:
         break
+else:
+    return "not found"
 return user''','That\'s real Python, and it\'s right.',['An <code>else</code> on a loop runs only if the loop never hit <code>break</code>. Exactly what\'s needed here.','Many people who write Python every day have never seen it, so a comment would be kind.'],['Python docs: else clauses on loops','https://docs.python.org/3/tutorial/controlflow.html#else-clauses-on-loops'],'for...else is real'),
q('bad','A user database','Remove users who are inactive','Go through the list and remove the old ones.','''
+for user in users:‹
+    if user.inactive:
+        users.remove(user)«''','It misses some of them.',['Removing one moves the rest up, and the loop then steps over the next user.','We had two old users in a row, and one survived. It works fine when they\'re not next to each other, so your test passes. Build a new list instead.'],['Python docs: for statements','https://docs.python.org/3/tutorial/controlflow.html#for-statements'],'Skipped every second one','Yes. Changing a list while walking through it is the problem.'),
q('fine','A search page','Return one page of results','No need to check if there are enough rows.','''
 def page(rows, start, size=20):
-    if start >= len(rows):
-        return []
-    end = min(start + size, len(rows))
-    return rows[start:end]
+    return rows[start:start + size]''','No crash. Slices are forgiving.',['<code>rows[40]</code> on a short list is an error, but <code>rows[40:60]</code> is just an empty list. We tried both ends.','The old code did the same work by hand. One warning: a negative start still counts from the end.'],['Python docs: Lists and slices','https://docs.python.org/3/tutorial/introduction.html#lists'],'Slices never go out of range'),
q('bad','A toolbar','Create the buttons in a loop','Each button opens its own page.','''
 buttons = []
 for page in ["home", "news", "help"]:
+    buttons.append(lambda: open_page(page))«''','Every button opens "help".',['The small function doesn\'t remember the value, it remembers the variable. By the time someone clicks, the loop is over and <code>page</code> is the last one.','We made three, and all three gave the last value. Use <code>lambda page=page: ...</code>.'],['Python FAQ: Lambdas in a loop','https://docs.python.org/3/faq/programming.html#why-do-lambdas-defined-in-a-loop-with-different-values-all-return-the-same-result'],'All buttons did the same thing'))
st('csharp','C#',EX+' We ran them, except where the answer says it comes from the documentation.',
q('bad','A desktop app','Save in the background','If saving fails, we catch it and show a message.','''
+async void Save() {«
+    await file.WriteAsync(data);
+}
 
 void OnClick() {
+    try { Save(); }‹
+    catch (Exception e) { ShowError(e); }
 }''','One failed save closes the whole app.',['With <code>async void</code> there\'s nothing to wait for, so the error never reaches your catch.','We ran it with a full disk. No message, just "Unhandled exception" and the program was gone. Return a <code>Task</code> and await it.'],['Microsoft: Async return types','https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/async-return-types'],'A failed save closed the app','Yes: that catch can never work. The reason is the word void above.'),
q('fine','A welcome page','Greet the user by name','Name can be null for new users, and that\'s OK.','''
-string text = "Hello ";
-if (user.Name != null) text += user.Name;
+string text = "Hello " + user.Name;''','No crash. Null joins as nothing.',['In C#, adding null to a string is the same as adding an empty one. We ran it and got "Hello ".','In Java you\'d get "Hello null". Sorry, Java.'],['Microsoft: Addition operators','https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/addition-operator'],'Null + string is fine'),
q('bad','A monthly clean-up','Count active users, then clear the list','Pick out the active ones first, so it\'s safe to clear.','''
+var active = users.Where(u => u.Active);«
 users.Clear();
+Log($"{active.Count()} active users");‹''','It always says 0.',['<code>Where</code> doesn\'t pick anything yet. It only remembers how to. The picking happens at <code>Count()</code>, and by then the list is empty.','We had two active users, and it reported 0. Add <code>.ToList()</code> to the first line.'],['Microsoft: Deferred execution','https://learn.microsoft.com/en-us/dotnet/standard/linq/deferred-execution-example'],'Counted after clearing','That\'s where it finally runs. The mistake was made two lines earlier.'),
q('bad','A busy web service','Close the HTTP client properly','It\'s disposable, so we dispose it after each request.','''
 async Task<string> GetRate() {
+    using var client = new HttpClient();«
     return await client.GetStringAsync(url);
 }''','Under load, the server runs out of connections.',['Each client opens its own connection, and after you close it the system keeps the port busy for a while. Enough requests and there are none left.','It looks like perfect housekeeping. Share one client, or use <code>IHttpClientFactory</code>.'],['Microsoft: HttpClient guidelines','https://learn.microsoft.com/en-us/dotnet/fundamentals/networking/http/httpclient-guidelines'],'Ran out of connections'),
q('fine','A payment service','Log the error and throw it again','Someone further up needs to handle it.','''
 try {
     Charge(order);
-} catch (Exception e) {
-    throw new Exception("failed: " + e.Message);
+} catch (Exception e) {
+    Log(e);
+    throw;
 }''','That lonely "throw" is right.',['On its own, <code>throw</code> sends the same error on with its full history. We checked: the type stays the same.','<code>throw e;</code> looks more complete, but it resets the history, and you lose where it started.'],['Microsoft: throw','https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/exception-handling-statements'],'A bare throw is right'))
st('rust','Rust',EX+' We ran them, except where the answer says it comes from the documentation.',
q('bad','A warehouse','Work out what\'s left in stock','Both are u32, because stock can\'t be negative.','''
 fn left(stock: u32, ordered: u32) -> u32 {
+    stock - ordered«
 }''','Order 5 with 2 in stock, and you have 4,294,967,293 left.',['In a debug build this panics. In a release build it wraps around in silence, unless you turn checks on.','So it crashes on your machine and lies in production. Use <code>checked_sub</code> or <code>saturating_sub</code>.'],['The Rust Book: Integer overflow','https://doc.rust-lang.org/book/ch03-02-data-types.html#integer-overflow'],'Four billion items in stock'),
q('fine','A command line tool','Reuse the name input','Trim it, then turn it into a number.','''
 let input = read_line()?;
+let input = input.trim();
+let input: i32 = input.parse().unwrap_or(0);''','Normal Rust.',['This is called shadowing. Each line makes a new variable with the same name, and it can even have a different type.','It keeps you from using the old, untrimmed one by mistake.'],['The Rust Book: Shadowing','https://doc.rust-lang.org/book/ch03-01-variables-and-mutability.html#shadowing'],'Shadowing is normal'),
q('bad','A newsletter','Send an email to every subscriber','The compiler gave a warning about an unused value, so I assigned it to _.','''
+let _ = subscribers
+    .iter()
+    .map(|s| send_email(s));«''','Nobody gets an email.',['<code>map</code> is lazy. It does nothing until somebody asks for the results, and nobody does.','The compiler tried to tell you, and <code>let _ =</code> told it to be quiet. We ran it: nothing was sent. Use a <code>for</code> loop.'],['Rust docs: Iterator, Laziness','https://doc.rust-lang.org/std/iter/index.html#laziness'],'Sent nothing at all'),
q('fine','A connection helper','Get the result out of the loop','Try until it works, then keep the connection.','''
+let conn = loop {
+    match connect() {
+        Ok(c) => break c,
+        Err(_) => sleep(ONE_SECOND),
+    }
+};''','Yes, break can return a value.',['A <code>loop</code> is an expression in Rust, and <code>break c</code> hands back <code>c</code>.','Fair question for a review: should it try forever? But as code, it\'s right.'],['The Rust Book: Returning values from loops','https://doc.rust-lang.org/book/ch03-05-control-flow.html#returning-values-from-loops'],'break can return a value'),
q('bad','A chat app','Show the first three letters as an avatar','Take a slice of the name.','''
 fn avatar(name: &str) -> &str {
+    &name[0..3]«
 }''','It crashes when Zoë signs up.',['The numbers count bytes, not letters. The ë takes two, so the cut lands in the middle of it and Rust panics.','We ran it with "Zoë!" and it did. Short names crash as well. Use <code>name.chars().take(3)</code>.'],['The Rust Book: Slicing strings','https://doc.rust-lang.org/book/ch08-02-strings.html#slicing-strings'],'Crashed on Zoë'))
st('kotlin','Kotlin',EX+' We ran them, except where the answer says it comes from the documentation.',
q('bad','A photo gallery','Go through all the photos','From the first to the last.','''
+for (i in 0..photos.size) {«
+    show(photos[i])
+}''','It crashes after the last photo.',['<code>0..size</code> includes size itself, so it goes one step too far.','You see every photo, then it falls over. Use <code>photos.indices</code> or <code>0..&lt;photos.size</code>.'],['Kotlin docs: Ranges','https://kotlinlang.org/docs/ranges.html'],'One step too far'),
q('fine','A game','Drop the else from when','There are only two levels, so an else can never run.','''
 enum class Level { EASY, HARD }
 
 fun lives(level: Level) = when (level) {
     Level.EASY -> 5
     Level.HARD -> 1
-    else -> 3
 }''','Better without it.',['The compiler knows every value of an enum, so it checks that you covered them all.','Add a third level later and this stops compiling, which is what you want. With the <code>else</code>, the new level would get 3 lives and nobody would notice.'],['Kotlin docs: when expressions','https://kotlinlang.org/docs/control-flow.html#when-expressions-and-statements'],'when doesn\'t need else here'),
q('bad','A newsletter','Skip users who turned off email','Return early if they don\'t want it.','''
 fun sendAll(users: List<User>) {
     users.forEach {
+        if (!it.wantsEmail) return«
         sendEmail(it)
     }
 }''','One "no" stops it for everybody after.',['Here <code>return</code> leaves the whole function, not just this round.','We had Ann (yes), Bob (no) and Cy (yes). Only Ann got the email. You want <code>return@forEach</code>.'],['Kotlin docs: Returns and jumps','https://kotlinlang.org/docs/returns.html'],'One no stopped everybody'),
q('bad','A sync job','Keep going when something fails','Catch everything, log it, try again.','''
 suspend fun syncForever() {
     while (true) {
         try {
             sync()
             delay(60_000)
+        } catch (e: Exception) {«
+            log("sync failed", e)
+        }
     }
 }''','You can\'t stop it any more.',['Kotlin cancels a coroutine by throwing a CancellationException. This catches that too, logs it and carries on.','So it keeps spinning after the screen is closed. Throw it again: <code>if (e is CancellationException) throw e</code>.'],['Kotlin docs: Cancellation is cooperative','https://kotlinlang.org/docs/cancellation-and-timeouts.html'],'Could never be cancelled'),
q('fine','A shopping cart','Use val for the cart','It never gets replaced.','''
-var cart = mutableListOf<Item>()
+val cart = mutableListOf<Item>()
 
 fun add(item: Item) {
     cart.add(item)
 }''','val doesn\'t mean frozen.',['It means the name always points to the same list. The list itself can still change.','We ran it. If you really want it frozen, use <code>listOf</code>, not <code>val</code>.'],['Kotlin docs: Mutable and read-only collections','https://kotlinlang.org/docs/collections-overview.html'],'val lists can still grow'))
st('swift','Swift',EX+' We ran them, except where the answer says it comes from the documentation.',
q('bad','A calendar app','Show the date','Year, month, day.','''
 let f = DateFormatter()
+f.dateFormat = "YYYY-MM-dd"«
 label.text = f.string(from: Date())''','For a few days each winter, it\'s next year.',['Capital <code>YYYY</code> means the year this week belongs to. It\'s the same as the normal year, except around New Year.','With US settings, 27 December 2026 came out as 2027-12-27. It passes every test you write in June. Use small <code>yyyy</code>.'],['Unicode: Date format patterns','https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table'],'Jumped to next year early'),
q('fine','A shopping cart','Add the free gift to a copy','The customer\'s own cart must stay as it is.','''
 struct Cart { var items: [Item] }
 
 func withGift(_ cart: Cart) -> Cart {
+    var copy = cart
+    copy.items.append(gift)
+    return copy
 }''','It really is a copy.',['A struct is copied when you assign it, and so is the array inside. The original doesn\'t change.','We checked: 1 item in the first, 2 in the copy. If Cart were a class, you\'d have changed both.'],['The Swift book: Structures and classes','https://docs.swift.org/swift-book/documentation/the-swift-programming-language/classesandstructures/'],'Structs really copy'),
q('bad','A news screen','Refresh every ten seconds','The timer stops when the screen goes away.','''
 class NewsScreen: UIViewController {
     var timer: Timer?
 
     func start() {
         timer = Timer.scheduledTimer(
             withTimeInterval: 10, repeats: true) { _ in
+            self.refresh()«
         }
     }
     deinit { timer?.invalidate() }‹
 }''','The screen never goes away.',['The timer holds on to the screen, so <code>deinit</code> is never called. And <code>deinit</code> was the only thing stopping the timer.','We ran it, and the object was never freed. With <code>[weak self]</code> it was freed at once.'],['The Swift book: Strong reference cycles for closures','https://docs.swift.org/swift-book/documentation/the-swift-programming-language/automaticreferencecounting/'],'The screen was never freed','Good eye: that line never runs. The reason is inside the timer.'),
q('fine','A log file','Unlock right after locking','Then I can\'t forget it.','''
 func write(_ line: String) {
     lock.lock()
+    defer { lock.unlock() }
     lines.append(line)
-    lock.unlock()
 }''','It doesn\'t unlock yet.',['<code>defer</code> means "do this on the way out". It runs after everything else, even if you return early.','We logged the order: first the work, then the unlock.'],['The Swift book: Deferred actions','https://docs.swift.org/swift-book/documentation/the-swift-programming-language/controlflow/'],'defer runs at the end'),
q('bad','A weather app','Show the temperature when it arrives','Load it, then put it on the label.','''
 URLSession.shared.dataTask(with: url) { data, _, _ in
     let t = parse(data)
+    self.label.text = "\\(t)°"«
 }.resume()''','Sometimes it shows late, sometimes it crashes.',['The answer arrives on a background thread, and the screen may only be changed from the main one.','It often looks fine on your phone. Wrap it in <code>DispatchQueue.main.async</code>, or use <code>@MainActor</code>.'],['Apple: Main Thread Checker','https://developer.apple.com/documentation/xcode/diagnosing-memory-thread-and-crash-issues-early'],'Changed the screen from the wrong thread'))
st('flutter','Flutter',EX+' We ran them, except where the answer says it comes from the documentation.',
q('bad','A profile page','Show the name when it\'s loaded','Fetch it, then update the screen.','''
 Future<void> load() async {
     final name = await api.fetchName();
+    setState(() => _name = name);«
 }''','Go back too quickly, and it throws an error.',['If the user leaves while it\'s loading, the page no longer exists, and you\'re updating something that\'s gone.','We ran it and got "setState() called after dispose()". Add <code>if (!mounted) return;</code> before it.'],['Flutter docs: State.mounted','https://api.flutter.dev/flutter/widgets/State/mounted.html'],'Updated a page that was gone'),
q('fine','A drawing app','Set up the brush in one go','Shorter, with no extra lines.','''
-final paint = Paint();
-paint.color = Colors.red;
-paint.strokeWidth = 3;
+final paint = Paint()
+  ..color = Colors.red
+  ..strokeWidth = 3;''','Two dots, no mistake.',['This is a cascade. It sets each value and hands back the Paint, not the last value.','We ran it: you get the object, with both values set.'],['Dart docs: Cascade notation','https://dart.dev/language/operators#cascade-notation'],'Two dots are fine'),
q('bad','A search page','Load the results','FutureBuilder shows a spinner until they arrive.','''
 Widget build(BuildContext context) {
     return FutureBuilder(
+        future: api.search(query),«
         builder: (context, snap) => Results(snap.data),
     );
 }''','It searches again every time the screen redraws.',['<code>build</code> can run many times: when you rotate, when the keyboard opens, when a parent changes. Each time starts a new request.','We redrew a page three times without changing anything, and it kept sending new requests. Start it in <code>initState</code> and keep it.'],['Flutter docs: FutureBuilder','https://api.flutter.dev/flutter/widgets/FutureBuilder-class.html'],'Asked the server on every redraw'),
q('fine','A video page','Use late for the controller','It gets its value in initState, so it isn\'t null when we need it.','''
 class _VideoState extends State<Video> {
-    VideoController? controller;
+    late final VideoController controller;
 
     @override
     void initState() {
         super.initState();
+        controller = VideoController(widget.url);
     }
 }''','That\'s what late is for.',['<code>late</code> means "I promise to set this before anyone reads it". And initState always runs before the first build.','Break the promise and it throws an error, which is better than a silent null.'],['Dart docs: Late variables','https://dart.dev/language/variables#late-variables'],'late is right here'),
q('bad','A notes app','Add a text field with some starting text','The controller holds the text.','''
 Widget build(BuildContext context) {
+    final text = TextEditingController(text: "Hello");«
     return TextField(controller: text);
 }''','What you typed disappears.',['Every redraw makes a new controller, with "Hello" in it again.','We typed something, redrew the page and were back to "Hello". Create it once in the state, and dispose of it at the end.'],['Flutter docs: TextEditingController','https://api.flutter.dev/flutter/widgets/TextEditingController-class.html'],'Lost what you typed'))
J=S['java']['rounds']
D='https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/'
J+=[
q('bad','A document store','Only let owners delete a document','Compare the two ids.','''
 void delete(Document doc, User user) {
+    if (doc.getOwnerId() == user.getId()) {«
         documents.remove(doc);
     }
 }''','It works for the first 127 users.',['The ids are <code>Long</code> objects, and <code>==</code> asks if they\'re the same object, not the same number. Java keeps ready-made objects for small numbers, so those match.','We tried it: 127 equals 127, but 128 doesn\'t equal 128. Every test with small ids passes. Use <code>equals</code>.'],['Java docs: Long.valueOf','https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Long.html'],'Worked for 127 users'),
q('bad','A price calculator','Use BigDecimal for the tax rate','Never use double for money.','''
-double tax = 0.1;
+BigDecimal tax = new BigDecimal(0.1);«''','It\'s still a double, just wearing a suit.',['<code>0.1</code> was already a double before BigDecimal saw it. We printed it and got 0.1000000000000000055511…','Give it text: <code>new BigDecimal("0.1")</code>.'],['Java docs: BigDecimal',D+'math/BigDecimal.html'],'Money that wasn\'t exact'),
q('bad','A checkout','Check that the customer paid the right amount','BigDecimal is exact, so equals is safe.','''
 boolean paidInFull(BigDecimal paid, BigDecimal price) {
+    return paid.equals(price);«
 }''','2.0 is not 2.00.',['For BigDecimal, <code>equals</code> also compares the number of decimals. We ran it: 2.0 equals 2.00 is false.','So a customer who paid in full is told they didn\'t. Use <code>paid.compareTo(price) == 0</code>.'],['Java docs: BigDecimal.equals',D+'math/BigDecimal.html'],'Paid in full, still refused'),
q('bad','An import tool','Always return how many rows we read','Even if something goes wrong halfway.','''
 int readAll(File f) throws IOException {
     int rows = 0;
     try {
         rows = parse(f);
+    } finally {
+        return rows;«
     }
 }''','Every error disappears.',['A <code>return</code> inside <code>finally</code> throws away the exception that was on its way out. No log, no crash, just 0.','We ran it with a broken number and got a calm 0 back.'],['Java language rules: try-finally','https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html'],'Swallowed every error'),
q('bad','A job queue','Spread the jobs over the workers','Hash the name, make it positive, take the remainder.','''
 Worker pick(String job) {
+    int i = Math.abs(job.hashCode()) % workers.length;«
     return workers[i];
 }''','Very rarely, it picks worker number −8.',['There\'s one number that has no positive twin: the smallest int. <code>Math.abs</code> gives it back unchanged, still negative.','A job called "polygenelubricants" does it. We ran that one with 10 workers and got −8. Use <code>Math.floorMod</code>.'],['Java docs: Math.abs(int)',D+'lang/Math.html'],'Picked a negative worker'),
q('bad','A login system','Keep people signed in for 30 days','Turn days into milliseconds. It goes in a long, so there\'s plenty of room.','''
+int days = 30;
+long lifetime = days * 24 * 60 * 60 * 1000;«''','The session ended before it started.',['The whole sum is done with ints, and only then put into the long. By that time it has already overflowed.','We got −1,702,967,296. With 24 days it works fine. Write <code>1000L</code>, first in the line, or use <code>Duration.ofDays(30)</code>.'],['Java language rules: Integer operations','https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html'],'Signed in for minus 20 days'),
q('bad','A customer list','Look customers up by email','Turn the list into a map once, then lookups are fast.','''
+Map<String, Customer> byEmail = customers.stream()
+    .collect(Collectors.toMap(«
+        Customer::getEmail, c -> c));''','Two people share an email, and the page is down.',['toMap doesn\'t overwrite like <code>map.put</code> does. On a second identical key it throws an IllegalStateException.','We ran it with the same address twice and it did. Say what should happen with a third argument, such as <code>(a, b) -> a</code>.'],['Java docs: Collectors.toMap',D+'util/stream/Collectors.html'],'Fell over a shared email'),
q('bad','A report','Write dates with dashes','Replace the dots in 12.04.2026.','''
 String withDashes(String date) {
+    return date.replaceAll(".", "-");«
 }''','You get ten dashes.',['<code>replaceAll</code> takes a pattern, and in a pattern a dot means "any character".','We ran it: "12.04.2026" became "----------". The plain <code>replace(".", "-")</code> also replaces all of them. Badly named, yes.'],['Java docs: String.replaceAll',D+'lang/String.html'],'Turned dates into dashes'),
q('bad','A loyalty program','Show the bonus points','Gold members get 100. The rest get whatever is stored, or null if nothing is.','''
 Integer points(Customer c) {
+    return c.isGold() ? 100 : stored.get(c.getId());«
 }''','A crash where there seems to be nothing to crash.',['One side is an int and the other an Integer, so Java turns both into an int. If the stored value is null, that fails with a NullPointerException.','We ran it, and it did. Use a normal <code>if</code>, or <code>Integer.valueOf(100)</code>.'],['Java language rules: Conditional operator','https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html'],'Crashed on a hidden null'),
q('fine','A file reader','Stop closing the file by hand','','''
-BufferedReader in = Files.newBufferedReader(path);
-try {
-    return in.readLine();
-} finally {
-    in.close();
+try (BufferedReader in = Files.newBufferedReader(path)) {
+    return in.readLine();
 }''','It still gets closed.',['Anything opened in the brackets after <code>try</code> is closed for you, even after a return or an error. We checked the order: closed first, then the error is handled.'],['Java tutorial: try-with-resources','https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html'],'It closes by itself'),
q('fine','A sign-up form','Turn the comparison around','It looks backwards, I know.','''
-if (answer.equals("yes")) {
+if ("yes".equals(answer)) {
     subscribe(user);
 }''','Backwards, and safer.',['If <code>answer</code> is null, the old line crashes. The new one just says false, because "yes" is never null. We ran it with null.','Some teams find it ugly. It\'s a matter of taste, not a bug.'],['Java docs: String.equals',D+'lang/String.html'],'"yes".equals is safer'),
q('fine','A seating plan','Leave both loops when a seat is found','Uses a label, so we don\'t need an extra variable.','''
+search:
 for (Row row : rows) {
     for (Seat seat : row.seats()) {
         if (seat.isFree()) {
             found = seat;
+            break search;
         }
     }
 }''','Not goto. Real Java, and correct.',['A label lets <code>break</code> leave the outer loop. We ran it, and it stops both.','Moving the loops into a method with <code>return</code> is often nicer to read. But there\'s no bug here.'],['Java tutorial: Branching statements','https://docs.oracle.com/javase/tutorial/java/nutsandbolts/branch.html'],'Labels are real Java'),
q('fine','A game board','Check for odd numbers with &','','''
 boolean isOdd(int n) {
-    return n % 2 == 1;
+    return (n & 1) == 1;
 }''','It looks like showing off, but it fixes a bug.',['In Java, −3 % 2 is −1, so the old line said −3 is not odd. The new one gets it right. We ran both.','<code>n % 2 != 0</code> is right too, and easier to read.'],['Java language rules: Remainder operator','https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html'],'The odd one was right'),
q('fine','A message handler','Remove the null check','','''
-if (msg != null && msg instanceof String) {
-    String text = (String) msg;
-    show(text);
+if (msg instanceof String text) {
+    show(text);
 }''','null was never going to get in.',['<code>null instanceof</code> anything is false, so the first check did nothing. We ran it.','The new form, in Java since version 16, also makes the variable for you.'],['JEP 394: Pattern matching for instanceof','https://openjdk.org/jeps/394'],'instanceof handles null'),
q('fine','A calendar','Remove all the break lines','','''
-switch (day) {
-    case 6: case 7: price = 20; break;
-    default: price = 12; break;
+switch (day) {
+    case 6, 7 -> price = 20;
+    default   -> price = 12;
 }''','Arrows don\'t fall through.',['With <code>-></code>, only that one line runs, so there\'s nothing to break out of. We ran it for a weekend and a weekday.','With the old colon, forgetting <code>break</code> would have been a real bug.'],['JEP 361: Switch expressions','https://openjdk.org/jeps/361'],'Arrow cases need no break'),
]
for r in S['java']['rounds']:
    if not r['why']:r['why']='No description was given.'
import os
T=os.path.dirname(os.path.abspath(__file__))
for f in('more1.py','more2.py'):exec(open(os.path.join(T,f)).read())
# The newer sets are plain text files, see tools/sets/README.md
RAN=' We ran them, except where the answer says it comes from the documentation.'
INTRO={'fresh':'Real code from real projects, a little shortened. Every hole here was made public recently, and every one has a fix. If you use one of these, update it.'}
def esc(t):return re.sub(r'&(?!\w+;)','&amp;',t)
def readset(path):
    rounds=[];name=None;cur=None;up=None
    def close():
        if not cur:return
        kind,when,title=[x.strip() for x in cur['top'].split(' | ')]
        src=cur['src'].rsplit(' | ',1);told=[esc(t) for t in cur['told']]
        if 'cve' in cur:
            c,d,f=[x.strip() for x in cur['cve'].split(' | ')];told.append(f'{c}. Made public on {d}. Fixed in {f}.')
        assert told and cur['head'] and cur['short'],title
        rounds.append(q(kind,esc(when),esc(title),cur['why'],'\n'.join(cur['code']),esc(cur['head']),told,[src[0].strip(),src[1].strip()],esc(cur['short'])))
    for l in open(path).read().split('\n'):
        m=re.match(r'(name|updated|why|head|src|cve|short):\s?(.*)$',l)
        if l.startswith('== '):close();cur=dict(top=l[3:],code=[],told=[],why='',head='',short='')
        elif m and cur is None:
            if m[1]=='name':name=m[2]
            else:up=m[2]
        elif m:cur[m[1]]=m[2].strip()
        elif cur is None or not l:continue
        elif cur['head']:
            assert l.startswith('- '),(path,l);cur['told'].append(l[2:])
        else:cur['code'].append(l)
    close();return name,rounds,up
for f in ('fresh','ts','go','php','ruby','c','cpp','sql','shell'):
    n,r,up=readset(os.path.join(T,'sets',f+'.txt'));S[f]=dict(id=f,name=n,**({'updated':up} if up else {}),intro=INTRO.get(f,EX+RAN),rounds=r)
assert S['fresh']['updated'] and len({r['title'][:45] for r in S['fresh']['rounds']})==len(S['fresh']['rounds']),'Titles must differ, ids are made from them'
for v in S.values():
    for r in v['rounds']:
        if not r['why']:r['why']='No description was given.'
# classics out of the first version
h=open('tools/index_v1.html').read();i=h.index('const ROUNDS=');j=h.index('];\nconst $=');cl=h[i+len('const ROUNDS='):j+1]
open('/tmp/classics.js','w').write('module.exports='+cl)
import subprocess
C=json.loads(subprocess.check_output(['node','-e',"console.log(JSON.stringify(require('/tmp/classics.js')))"]))
ORDER=['fresh','classics','java','spring','jpa','js','ts','python','csharp','go','rust','kotlin','swift','flutter','php','ruby','c','cpp','sql','shell']
S={'classics':dict(id='classics',name='Famous ones',intro='True stories. Real code, or close to it, with a few names changed so you can\'t guess.',rounds=C),**S}
assert set(ORDER)==set(S);S={k:S[k] for k in ORDER}
for k,v in S.items():
    for r in v['rounds']:   # a lasting id: answers are stored under it, so never change one after launch
        t=re.sub(r'[^a-z0-9]+','-',r['title'].lower()).strip('-');r2=dict(id=k+'/'+t[:48].strip('-'),**r);r.clear();r.update(r2)
    n={}
    for r in v['rounds']:
        i=r['id'];n[i]=n.get(i,0)+1
        if n[i]>1:r['id']=i+'-'+str(n[i])
    b=sum(r['kind']=='bad' for r in v['rounds']);assert len(v['rounds'])>=5 and b>=3 and len(v['rounds'])-b>=2,(k,b)
    out='add('+re.sub(r'\[\n\s+("[+\- ]"),\n\s+("(?:[^"\\]|\\.)*")(?:,\n\s+("x\d?"))?\n\s+\]',lambda m:'['+', '.join(x for x in m.groups() if x)+']',json.dumps(v,indent=1,ensure_ascii=False))+');\n'
    open(f'sets/{k}.js','w').write(out)
print({k:len(v['rounds']) for k,v in S.items()})
open('/tmp/urls.txt','w').write('\n'.join(sorted({r['src'][1].split('#')[0] for v in S.values() for r in v['rounds']})))

open('db/questions.sql','w').write('insert into questions(id) values\n'+',\n'.join("('%s')"%r['id'] for v in S.values() for r in v['rounds'])+'\non conflict do nothing;\n')
p='README.md';t=open(p).read();open(p,'w').write(re.sub(r'There are \d+ questions',f"There are {sum(len(v['rounds']) for v in S.values())} questions",t))
