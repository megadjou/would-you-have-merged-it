M='https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/'
S['js']['rounds']+=[
q('bad','A checkout','Round prices to two decimals','Multiply by 100, round, divide by 100.','''
 function toCents(price) {
+    return Math.round(price * 100) / 100;«
 }''','1.005 becomes 1, not 1.01.',['1.005 can\'t be stored exactly. It\'s really a tiny bit less, so it rounds down. <code>toFixed(2)</code> gives 1.00 as well, we tried both.','For money, count whole cents from the start.'],['MDN: Number encoding',M+'Global_Objects/Number'],'Lost a cent'),
q('bad','A profile page','Check that we have a user before using it','typeof tells us if it\'s an object.','''
+if (typeof user === "object") {«
     showName(user.name);
 }''','null says it\'s an object too.',['<code>typeof null</code> is "object". It\'s a mistake from 1995 that can never be fixed, because too many pages depend on it.','We ran it with null and it crashed on <code>.name</code>.'],['MDN: typeof null',M+'Operators/typeof'],'null pretended to be an object'),
q('bad','A booking form','Start the booking on 31 January','Year, month, day.','''
+const start = new Date(2026, 1, 31);«''','It starts on 3 March.',['Months count from 0, so 1 is February. February has no 31st, so the date rolls over into March without a word.','We ran it: Tue Mar 03 2026. Days count from 1, by the way. Just the months.'],['MDN: Date() constructor',M+'Global_Objects/Date/Date'],'January became March'),
q('bad','An order system','Work on a copy of the order','The original must not change.','''
+const copy = { ...order };«
+copy.address.city = "Doha";''','The original order moved to Doha.',['The three dots copy one level only. The address inside is still the same object in both.','We checked the original afterwards, and it said Doha. <code>structuredClone(order)</code> copies everything.'],['MDN: Spread syntax',M+'Operators/Spread_syntax'],'Changed the original too'),
q('bad','A shopping cart','Add up the prices','Go through them and add each one.','''
 let total = 0;
+for (const price in prices) {«
+    total += price;
+}''','10 + 20 is "001".',['<code>in</code> gives you the positions, as text: "0", then "1". You wanted <code>of</code>.','0 + "0" + "1" glues them together. We ran it with [10, 20] and got the text 001.'],['MDN: for...in',M+'Statements/for...in'],'Added the positions'),
q('bad','A guest list','Let people in if they\'re on the list','indexOf looks the name up.','''
+if (guests.indexOf(name)) {«
     letIn(name);
 }''','It lets in strangers and stops the first guest.',['Not found gives −1, and −1 counts as true. The first guest is at position 0, and 0 counts as false.','Exactly backwards at both ends. Use <code>guests.includes(name)</code>.'],['MDN: Array.prototype.indexOf()',M+'Global_Objects/Array/indexOf'],'Let strangers in'),
q('bad','An import tool','Turn the text into numbers','map with parseInt, one line.','''
 const parts = ["1", "2", "3"];
+const numbers = parts.map(parseInt);«''','You get 1, NaN, NaN.',['map also passes the position, and parseInt takes it as the number base. So it reads "2" in base 1, which doesn\'t exist, and "3" in base 2.','Use <code>map(Number)</code>.'],['MDN: parseInt()',M+'Global_Objects/parseInt'],'Two out of three were NaN'),
q('bad','A calendar','Make a full copy of the event','Turn it into JSON and back.','''
+const copy = JSON.parse(JSON.stringify(event));«
 showYear(copy.date.getFullYear());''','The date isn\'t a date any more.',['JSON has no dates, so it comes back as text, and <code>getFullYear</code> crashes. We ran it.','Functions and undefined values disappear altogether. <code>structuredClone</code> keeps dates.'],['MDN: JSON.stringify()',M+'Global_Objects/JSON/stringify'],'Turned a date into text'),
q('bad','A contact list','Build an object for each name','Shorter with an arrow.','''
-const items = names.map(n => { return { name: n }; });
+const items = names.map(n => { name: n });«''','A list full of undefined.',['After the arrow, <code>{</code> starts a block of code, not an object. <code>name:</code> becomes a label, and nothing is returned.','No error at all. You need brackets around it: <code>n => ({ name: n })</code>.'],['MDN: Arrow functions',M+'Functions/Arrow_functions'],'Returned nothing'),
q('fine','A sorting demo','Swap two values without a helper','','''
-const tmp = a;
-a = b;
-b = tmp;
+[a, b] = [b, a];''','Both change at once, correctly.',['The right side is built first, with the old values, and then handed out. We ran it.','Just make sure the line before ends with a semicolon, or JavaScript reads the two as one.'],['MDN: Destructuring',M+'Operators/Destructuring'],'Swapping in one line works'),
q('fine','A user API','Never send the password back','Take it out of the copy we send.','''
-delete user.password;
-return user;
+const { password, ...safe } = user;
+return safe;''','Better than before.',['It puts the password in one variable and everything else in <code>safe</code>. The original user isn\'t touched, which <code>delete</code> did do.','Someone will complain that <code>password</code> is unused. That\'s the point.'],['MDN: Rest property',M+'Operators/Destructuring'],'Password left out properly'),
q('fine','A dashboard','Load both lists at the same time','They don\'t depend on each other.','''
-const users = await getUsers();
-const orders = await getOrders();
+const [users, orders] = await Promise.all(
+    [getUsers(), getOrders()]);''','Faster, and in the right order.',['Both start at once, and the results come back in the order you asked, even if the second finishes first. We checked that.','If one fails, the whole thing fails. Here that\'s fine.'],['MDN: Promise.all()',M+'Global_Objects/Promise/all'],'Promise.all keeps the order'),
q('fine','A payment run','Wait for each payment inside the loop','They must go out one after another.','''
+for (const p of payments) {
+    await send(p);
+}''','That\'s how you do it.',['Many linters warn about await in a loop, because it\'s slow. But when the order matters, slow is what you want.','We ran it with a slow one first: the second waited.'],['MDN: for await and loops',M+'Statements/for...of'],'Waiting in a loop is fine here'),
q('fine','A chat app','Get the last message','','''
-const last = messages[messages.length - 1];
+const last = messages.at(-1);''','−1 is allowed here.',['<code>at</code> counts from the end for negative numbers. On an empty list both versions give undefined.','<code>messages[-1]</code> would not work. That one is always undefined.'],['MDN: Array.prototype.at()',M+'Global_Objects/Array/at'],'at(-1) is the last one'),
q('fine','A settings page','Turn the value into true or false','','''
-const hasName = name ? true : false;
+const hasName = !!name;''','Two exclamation marks, no typo.',['The first turns it into the opposite boolean, and the second turns it back. Empty text becomes false, and "a" becomes true.','<code>Boolean(name)</code> says the same thing more politely.'],['MDN: Logical NOT',M+'Operators/Logical_NOT'],'!! is on purpose'),
]
P_='https://docs.python.org/3/'
S['python']['rounds']+=[
q('bad','A sync job','Stop when we reach the last order','Compare the ids.','''
 for order in orders:
+    if order.id is last_id:«
         break
     sync(order)''','It never stops.',['<code>is</code> asks if two things are the same object, not if they\'re equal. Python reuses small numbers, so 5 works.','We tried 1000, and it said False. Use <code>==</code>.'],['Python docs: Identity comparisons',P_+'reference/expressions.html#is-not'],'Worked only for small numbers'),
q('bad','An invoice','Round to whole euros','The usual rounding.','''
 def euros(amount):
+    return round(amount)«''','2.50 becomes 2.',['Python rounds halves to the nearest even number. So 2.5 gives 2, and 3.5 gives 4. We ran both.','It\'s fairer over many numbers, but probably not what accounting expects. Use <code>Decimal</code> with ROUND_HALF_UP.'],['Python docs: round()',P_+'library/functions.html#round'],'Half a euro went missing'),
q('bad','A log file','Use the current time if none is given','','''
+def log(message, at=datetime.now()):«
     write(f"{at} {message}")''','Every line has the same time.',['The default is worked out once, when the program starts, not on each call.','We called it twice with a pause between, and got the same time. Use <code>at=None</code> and fill it in inside.'],['Python docs: Default argument values',P_+'tutorial/controlflow.html#default-argument-values'],'Time stood still'),
q('bad','A background worker','Never let one failure stop the worker','Catch everything and carry on.','''
 while True:
     try:
         work()
+    except:«
+        pass''','You can\'t stop it with Ctrl+C.',['A bare <code>except</code> also catches the signal to quit. We sent it three times, and it kept going.','It hides every bug as well. Write <code>except Exception as e:</code> and log it.'],['Python docs: Exception hierarchy',P_+'library/exceptions.html#exception-hierarchy'],'Ignored Ctrl+C'),
q('bad','A board game','Create an empty 3 by 3 board','Three rows of three zeros.','''
+board = [[0] * 3] * 3«
 board[0][0] = 1''','The mark appears in all three rows.',['The outer <code>* 3</code> doesn\'t make three rows. It lists the same row three times.','We ran it: [[1, 0, 0], [1, 0, 0], [1, 0, 0]]. Use <code>[[0] * 3 for _ in range(3)]</code>.'],['Python FAQ: Multidimensional lists',P_+'faq/programming.html#how-do-i-create-a-multidimensional-list'],'One row, three times'),
q('bad','A search API','Show ten results unless told otherwise','','''
 def search(text, limit=None):
+    limit = limit or 10«
     return find(text)[:limit]''','Ask for 0, get 10.',['<code>or</code> takes the second value when the first counts as false, and 0 does.','We asked for 0 and got 10. Write <code>if limit is None: limit = 10</code>.'],['Python docs: Truth value testing',P_+'library/stdtypes.html#truth-value-testing'],'Zero became ten'),
q('bad','A report','Work out the average without loading everything','A generator saves memory.','''
+rows = (parse(line) for line in file)«
 total = sum(rows)
+average = total / len(list(rows))‹''','It divides by zero.',['A generator can be used once. <code>sum</code> eats it all, and the second time it\'s empty.','We ran it: the sum was 6, the length was 0. Use a list, or count while you add.'],['Python docs: Generators',P_+'tutorial/classes.html#generators'],'The second read was empty','You found where it blows up. The cause is the generator two lines above.'),
q('bad','A file converter','Remove .txt from the file name','','''
 def base(name):
+    return name.strip(".txt")«''','"text.txt" becomes "e".',['<code>strip</code> doesn\'t remove that word. It removes any of those letters, from both ends, until it meets another one.','"report.txt" fails too: the last t of report goes as well. Use <code>removesuffix(".txt")</code>.'],['Python docs: str.strip',P_+'library/stdtypes.html#str.strip'],'Ate half the name'),
q('bad','A class register','Sort the names','','''
+names = names.sort()«
 for name in names:
     print(name)''','names is now None.',['<code>sort</code> sorts the list where it is and gives nothing back. Then you replace your list with that nothing.','Use <code>names.sort()</code> alone, or <code>names = sorted(names)</code>.'],['Python docs: Sorting',P_+'howto/sorting.html'],'Sorted the list into nothing'),
q('fine','A geometry helper','Swap width and height','','''
-tmp = width
-width = height
-height = tmp
+width, height = height, width''','No helper needed.',['Python works out the whole right side first, then assigns. We ran it.'],['Python docs: Assignment',P_+'reference/simple_stmts.html#assignment-statements'],'Swapping in one line works'),
q('fine','A ticket shop','Check the age with one condition','','''
-if age >= 18 and age < 65:
+if 18 <= age < 65:
     price = FULL''','Python reads it like maths.',['It means exactly what it looks like. In many other languages it compiles and does something silly, which is why it looks wrong.'],['Python docs: Comparisons',P_+'reference/expressions.html#comparisons'],'Chained comparisons are real'),
q('fine','A settings loader','Merge the defaults with the user\'s settings','The user\'s choice wins.','''
-settings = defaults.copy()
-settings.update(user)
+settings = {**defaults, **user}''','Correct, and the order matters.',['When both have the same key, the later one wins. We ran it, and the user\'s value was kept.','Since Python 3.9 you can also write <code>defaults | user</code>.'],['Python docs: Dictionary displays',P_+'reference/expressions.html#dictionary-displays'],'Later values win'),
q('fine','A command line tool','Don\'t trim the number first','int() can handle it.','''
 text = input("How many? ")
-count = int(text.strip())
+count = int(text)''','int doesn\'t mind the spaces.',['It ignores spaces and line breaks around the number. We gave it " 42" with a line break, and got 42.','Letters still raise an error, as they should.'],['Python docs: int()',P_+'library/functions.html#int'],'int() trims by itself'),
q('fine','A job queue','Shorter check for an empty queue','','''
-if len(jobs) == 0:
+if not jobs:
     return "nothing to do"''','That\'s the Python way.',['An empty list counts as false. The style guide even recommends it.','One difference: it\'s also true for None. The old line would have crashed there.'],['PEP 8: Programming recommendations','https://peps.python.org/pep-0008/#programming-recommendations'],'Empty lists count as false'),
q('fine','A file reader','Return from inside the with block','','''
 def read(path):
     with open(path) as f:
-        text = f.read()
-    return text
+        return f.read()''','The file still gets closed.',['<code>with</code> closes the file on the way out, however you leave: a return, an error, anything. We checked that it was closed.'],['Python docs: The with statement',P_+'reference/compound_stmts.html#the-with-statement'],'with closes it anyway'),
]
C_='https://learn.microsoft.com/en-us/dotnet/'
S['csharp']['rounds']+=[
q('bad','A download window','Show the progress in percent','','''
 int done, total;
+double percent = done / total * 100;«''','0%, 0%, 0%, done.',['Both numbers are ints, so 1 / 4 is 0, and 0 times 100 is still 0. Putting it in a double comes too late.','We ran it with 1 of 4. Write <code>100.0 * done / total</code>.'],['Microsoft: Integer division',C_+'csharp/language-reference/operators/arithmetic-operators'],'Stuck at zero percent'),
q('bad','A desktop app','Load the data when the button is clicked','LoadAsync returns a task, so I take its result.','''
 void OnClick(object sender, EventArgs e) {
+    var data = LoadAsync().Result;«
     Show(data);
 }''','The window freezes for good.',['<code>.Result</code> blocks the window while it waits. LoadAsync wants to finish on that same window thread, so each waits for the other.','Make the handler <code>async void</code> and <code>await</code> it. For click handlers, that\'s the one right use of async void.'],['Microsoft: Async best practices',C_+'csharp/asynchronous-programming/async-scenarios'],'Two sides waiting for each other'),
q('bad','A toolbar','Give each button its own number','','''
 for (int i = 0; i < 3; i++) {
+    buttons[i].Click += (s, e) => Open(i);«
 }''','Every button opens number 3.',['They all share the same <code>i</code>, and when somebody clicks, the loop has finished and i is 3.','We made three, and got 3, 3, 3. Copy it first: <code>int n = i;</code>. A <code>foreach</code> doesn\'t have this problem.'],['Microsoft: Captured variables',C_+'csharp/language-reference/operators/lambda-expressions'],'All buttons did the same thing'),
q('bad','A sign-up form','Remove the spaces from the username','','''
+name.Replace(" ", "");«
 Save(name);''','Nothing changes.',['Text can\'t be changed in C#. <code>Replace</code> gives you a new one, and here it\'s thrown away.','Write <code>name = name.Replace(" ", "")</code>.'],['Microsoft: String.Replace',C_+'api/system.string.replace'],'Threw away the result'),
q('bad','A warehouse','Say so when an item is unknown','','''
 Dictionary<string, Item> items;
 
+var item = items[code];«
+if (item == null)
+    return "Unknown item";''','It crashes before it gets to the check.',['Asking a dictionary for a key it doesn\'t have throws a KeyNotFoundException. It never gives you null.','Use <code>TryGetValue</code>. People coming from Java get caught by this all the time.'],['Microsoft: Dictionary indexer',C_+'api/system.collections.generic.dictionary-2.item'],'Crashed on an unknown item'),
q('bad','An invoice','Round to whole euros','','''
 int Euros(double amount) {
+    return (int)Math.Round(amount);«
 }''','2.50 becomes 2.',['By default, halves go to the nearest even number: 2.5 gives 2, 3.5 gives 4. We ran both.','Say what you want: <code>MidpointRounding.AwayFromZero</code>.'],['Microsoft: Math.Round',C_+'api/system.math.round'],'Half a euro went missing'),
q('bad','A chat server','Remove people who left','','''
+foreach (var user in users) {‹
+    if (user.HasLeft)
+        users.Remove(user);«
+}''','It crashes when someone leaves.',['You can\'t change a list while a foreach is going through it. We ran it and got an InvalidOperationException.','Use <code>users.RemoveAll(u => u.HasLeft)</code>.'],['Microsoft: List.RemoveAll',C_+'api/system.collections.generic.list-1.removeall'],'Changed the list while reading it','Yes. The loop and the remove can\'t live together.'),
q('bad','A help desk','Find the free agent, or null if there isn\'t one','','''
+var agent = agents.Where(a => a.IsFree).First();«
 if (agent == null)
     return "Everyone is busy";''','When everyone is busy, it crashes.',['<code>First</code> insists that there is one, and throws if there isn\'t. We ran it on an empty list.','You wanted <code>FirstOrDefault</code>.'],['Microsoft: Enumerable.First',C_+'api/system.linq.enumerable.first'],'Nobody free, so it crashed'),
q('bad','A price import','Read prices from a file','They\'re written like 1.5.','''
 double Price(string text) {
+    return double.Parse(text);«
 }''','In Germany, 1.5 is 15.',['It reads numbers the way the computer\'s language writes them. In German the dot separates thousands, so it\'s ignored.','We ran it with German settings and got 15. No error. Pass <code>CultureInfo.InvariantCulture</code>.'],['Microsoft: Double.Parse',C_+'api/system.double.parse'],'Ten times the price in Germany'),
q('fine','A cache','Create the list only when needed','','''
-if (items == null)
-    items = new List<Item>();
+items ??= new List<Item>();
 items.Add(item);''','Same thing, shorter.',['<code>??=</code> only assigns when the left side is null. We ran it.'],['Microsoft: ?? and ??=',C_+'csharp/language-reference/operators/null-coalescing-operator'],'??= is fine'),
q('fine','An export','Drop the braces from using','Will the file still be closed?','''
-using (var file = File.CreateText(path)) {
-    file.Write(text);
-}
+using var file = File.CreateText(path);
+file.Write(text);''','Yes, at the end of the method.',['Without braces, it\'s closed when the surrounding block ends. We checked the order: first the work, then the closing.','If you need to read the file again in the same method, keep the braces.'],['Microsoft: using statement',C_+'csharp/language-reference/statements/using'],'It closes at the end'),
q('fine','A login check','Compare the text with ==','','''
-if (role.Equals("admin")) {
+if (role == "admin") {
     ShowAdminMenu();
 }''','In C#, that\'s right.',['For strings, <code>==</code> compares the letters. We built the same word in two different ways, and it said true.','It\'s even safer: if role is null, the old line crashes and this one doesn\'t. Java people, breathe.'],['Microsoft: String equality',C_+'csharp/language-reference/operators/equality-operators'],'== compares the letters'),
q('fine','A cart page','Check for null and count in one go','','''
-if (items != null && items.Count > 0) {
+if (items is { Count: > 0 }) {
     ShowCart(items);
 }''','It checks for null too.',['This pattern only matches if there\'s an object at all. We ran it with null and got false, with no crash.','Whether it\'s easier to read is another discussion.'],['Microsoft: Property patterns',C_+'csharp/language-reference/operators/patterns'],'The pattern handles null'),
q('fine','A dashboard','Load both at the same time','','''
-var users = await GetUsers();
-var orders = await GetOrders();
+var usersTask = GetUsers();
+var ordersTask = GetOrders();
+var users = await usersTask;
+var orders = await ordersTask;''','They really do run together.',['The work starts when you call the method, not when you await it. So both are already on their way.','<code>Task.WhenAll</code> is the tidier way, especially when one of them can fail.'],['Microsoft: Start tasks concurrently',C_+'csharp/asynchronous-programming/'],'Started together'),
q('fine','A price list','Take the pair apart in the loop','','''
-foreach (var pair in prices) {
-    Print(pair.Key, pair.Value);
+foreach (var (name, price) in prices) {
+    Print(name, price);
 }''','Works on dictionaries.',['Each pair can be split into its two parts right there. We ran it.','Nicer to read than Key and Value everywhere.'],['Microsoft: Deconstructing',C_+'csharp/fundamentals/functional/deconstruct'],'Pairs can be split'),
]
R_='https://doc.rust-lang.org/'
S['rust']['rounds']+=[
q('bad','A web form','Read the age from the form','','''
 fn age(text: &str) -> u32 {
+    text.trim().parse().unwrap()«
 }''','Someone types "12a", and the program stops.',['<code>unwrap</code> means "I\'m sure this works". With text from people, you never are.','We ran it with "12a" and it panicked. Return a <code>Result</code> and let the caller decide.'],['The Rust Book: To panic or not',R_+'book/ch09-03-to-panic-or-not-to-panic.html'],'Panicked on a typo'),
q('bad','A sensor','Store the value in one byte','It\'s a small number anyway.','''
 fn pack(value: u32) -> u8 {
+    value as u8«
 }''','300 becomes 44.',['<code>as</code> cuts off what doesn\'t fit, without a warning.','We ran it. Use <code>u8::try_from(value)</code>, which tells you when it doesn\'t fit.'],['Rust reference: Numeric casts',R_+'reference/expressions/operator-expr.html#numeric-cast'],'Cut the number short'),
q('bad','A playlist','Print all the songs','The last index is the length minus one.','''
+for i in 0..songs.len() - 1 {«
     println!("{}", songs[i]);
 }''','The last song is missing.',['<code>0..n</code> already stops before n, so this takes one away twice. We ran it with three songs and saw two.','With an empty list it\'s worse, because 0 minus 1 doesn\'t fit in a usize. Just write <code>for song in &songs</code>.'],['Rust docs: Range',R_+'std/ops/struct.Range.html'],'The last song was missing'),
q('bad','A restaurant menu','Show the dishes in the order they were added','','''
 let mut menu = HashMap::new();
 menu.insert("Soup", 5);
 menu.insert("Fish", 12);
 
+for (dish, price) in &menu {«
+    println!("{dish}: {price}");
+}''','A different order each time you start it.',['A HashMap doesn\'t remember any order, and Rust mixes it differently on every run, on purpose.','Use a <code>Vec</code> of pairs, or a <code>BTreeMap</code> if alphabetical is fine.'],['Rust docs: HashMap',R_+'std/collections/struct.HashMap.html'],'The menu kept changing'),
q('bad','A setup script','Ask before deleting','','''
 let mut answer = String::new();
 io::stdin().read_line(&mut answer)?;
+if answer == "yes" {«
     delete_all();
 }''','You type yes, and nothing happens.',['<code>read_line</code> keeps the line break, so the answer is "yes" plus Enter.','We compared them, and it said false. Use <code>answer.trim()</code>.'],['Rust docs: Stdin::read_line',R_+'std/io/struct.Stdin.html#method.read_line'],'yes wasn\'t yes'),
q('bad','A cash register','Check that the amount is exactly right','','''
 let total = 0.1 + 0.2;
+if total == 0.3 {«
     open_drawer();
 }''','The drawer stays shut.',['0.1 + 0.2 is 0.30000000000000004. It\'s the same in nearly every language, and Rust is no exception. We ran it.','Count cents in whole numbers.'],['Rust docs: f64',R_+'std/primitive.f64.html'],'0.1 + 0.2 isn\'t 0.3'),
q('bad','A task list','Remove the finished tasks','','''
+for i in 0..tasks.len() {‹
+    if tasks[i].done {
+        tasks.remove(i);«
+    }
+}''','It panics.',['The end of the loop was fixed at the start, but the list gets shorter. Soon <code>i</code> points past the end.','We ran it and it did. Use <code>tasks.retain(|t| !t.done)</code>.'],['Rust docs: Vec::retain',R_+'std/vec/struct.Vec.html#method.retain'],'Walked off the end','Yes. The loop still believes the old length.'),
q('bad','A game','Update the player and print the score','','''
 let player = RefCell::new(Player::new());
 
 let mut p = player.borrow_mut();
 p.score += 10;
+println!("{}", player.borrow().score);«''','It compiles, then panics.',['RefCell moves the borrowing rules from compile time to run time. <code>p</code> still holds it for writing, so nobody else may read.','We ran it. Print <code>p.score</code>, or let <code>p</code> go first.'],['The Rust Book: RefCell',R_+'book/ch15-05-interior-mutability.html'],'Borrowed twice'),
q('bad','A report tool','Write the report, then exit with a success code','','''
 let mut out = BufWriter::new(File::create("report.txt")?);
 writeln!(out, "{report}")?;
+std::process::exit(0);«''','The file is empty.',['The writer collects text in memory and writes it when it\'s dropped. <code>exit</code> leaves at once and drops nothing.','We ran it: 0 bytes. Call <code>out.flush()?</code> first, or just return from main.'],['Rust docs: process::exit',R_+'std/process/fn.exit.html'],'An empty report'),
q('fine','A config reader','Replace the match with a question mark','','''
-let text = match fs::read_to_string(path) {
-    Ok(t) => t,
-    Err(e) => return Err(e),
-};
+let text = fs::read_to_string(path)?;''','That\'s all it needs.',['The question mark does exactly that: carry on with the value, or return the error.','It can also convert the error into your own type on the way.'],['The Rust Book: The ? operator',R_+'book/ch09-02-recoverable-errors-with-result.html'],'? returns the error'),
q('fine','A price calculator','Remove the return and the semicolon','','''
 fn total(price: i32, count: i32) -> i32 {
-    return price * count;
+    price * count
 }''','The last line is the answer.',['Without a semicolon, the last expression is what the function returns.','Put the semicolon back without the return, and it stops compiling. So you can\'t get it wrong quietly.'],['The Rust Book: Functions with return values',R_+'book/ch03-03-how-functions-work.html'],'No return needed'),
q('fine','A sales report','Remove the check for an empty list','','''
-if sales.is_empty() {
-    return 0;
-}
 sales.iter().sum()''','The sum of nothing is 0.',['No crash and no special case. We ran it on an empty list.','Careful with <code>max</code>: that one gives you an Option, because nothing has no biggest.'],['Rust docs: Iterator::sum',R_+'std/iter/trait.Iterator.html#method.sum'],'Summing nothing is fine'),
q('fine','A shared counter','Drop the lock before the slow part','','''
 let mut count = counter.lock().unwrap();
 *count += 1;
+drop(count);
 send_report();''','Good thinking.',['The lock is released when <code>count</code> goes away. Dropping it by hand lets other threads in while the report is being sent.','Nothing is deleted. The number stays where it is.'],['Rust docs: Mutex',R_+'std/sync/struct.Mutex.html'],'drop releases the lock'),
q('fine','A message queue','Take all the messages out at once','','''
 fn take_all(&mut self) -> Vec<Message> {
-    let all = self.messages.clone();
-    self.messages.clear();
-    all
+    std::mem::take(&mut self.messages)
 }''','Same result, no copying.',['It hands you the list and leaves an empty one in its place. We checked both.','The old version copied every message, only to throw the originals away.'],['Rust docs: mem::take',R_+'std/mem/fn.take.html'],'take leaves an empty list'),
q('fine','A ticket shop','Use if to pick the value','','''
-let price;
-if age < 18 {
-    price = 5;
-} else {
-    price = 10;
-}
+let price = if age < 18 { 5 } else { 10 };''','if gives back a value.',['Rust has no <code>?:</code> because it doesn\'t need one. Both sides must have the same type, or it won\'t compile.'],['The Rust Book: if in a let statement',R_+'book/ch03-05-control-flow.html#using-if-in-a-let-statement'],'if can return a value'),
]
