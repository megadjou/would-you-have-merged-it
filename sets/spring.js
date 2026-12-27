add({
 "id": "spring",
 "name": "Spring and Spring Security",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them, except where the answer says it comes from the documentation.",
 "rounds": [
  {
   "id": "spring/save-each-order-in-its-own-transaction",
   "kind": "bad",
   "when": "An order import",
   "title": "Save each order in its own transaction",
   "why": "If one order fails, only that one is undone.",
   "code": [
    [" ", "@Service"],
    [" ", "class OrderImport {"],
    [" ", "    public void importAll(List<Order> orders) {"],
    ["+", "        orders.forEach(o -> importOne(o));", "x"],
    [" ", "    }"],
    [" ", ""],
    ["+", "    @Transactional", "x2"],
    ["+", "    public void importOne(Order o) { ... }"],
    [" ", "}"]
   ],
   "head": "There is no transaction at all.",
   "told": [
    "Spring adds the transaction in a wrapper around your class. A method calling another method in the same class never goes through the wrapper.",
    "We checked inside the method. Called from outside: transaction on. Called from <code>importAll</code>: off. No warning, no error."
   ],
   "src": [
    "Spring docs: Using @Transactional",
    "https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html"
   ],
   "short": "The transaction never started",
   "near": "Yes, this is about that annotation. It does nothing here."
  },
  {
   "id": "spring/remove-autowired-from-the-constructor",
   "kind": "fine",
   "when": "A new service",
   "title": "Remove @Autowired from the constructor",
   "why": "It's noise.",
   "code": [
    [" ", "@Service"],
    [" ", "class InvoiceService {"],
    [" ", "    private final Invoices invoices;"],
    [" ", ""],
    ["-", "    @Autowired"],
    [" ", "    InvoiceService(Invoices invoices) {"],
    [" ", "        this.invoices = invoices;"],
    [" ", "    }"],
    [" ", "}"]
   ],
   "head": "It works without it.",
   "told": [
    "If a class has just one constructor, Spring uses it. That's been true since version 4.3.",
    "With two constructors you have to point at one again."
   ],
   "src": [
    "Spring docs: Using @Autowired",
    "https://docs.spring.io/spring-framework/reference/core/beans/annotation-config/autowired.html"
   ],
   "short": "Not needed with one constructor"
  },
  {
   "id": "spring/lock-down-the-admin-endpoints",
   "kind": "bad",
   "when": "An API with an admin area",
   "title": "Lock down the admin endpoints",
   "why": "The API is public, and admin needs the ADMIN role.",
   "code": [
    [" ", "http.authorizeHttpRequests(a -> a"],
    [" ", "    .requestMatchers(\"/api/**\").permitAll()", "x"],
    ["+", "    .requestMatchers(\"/api/admin/**\").hasRole(\"ADMIN\")", "x2"],
    [" ", "    .anyRequest().authenticated());"]
   ],
   "head": "Anyone can open the admin area.",
   "told": [
    "Rules are read from top to bottom and the first match wins. <code>/api/admin/users</code> already matches <code>/api/**</code>, so the admin rule is never reached.",
    "We called it signed out and got the full answer, status 200. Put the narrow rule first."
   ],
   "src": [
    "Spring Security docs: Authorize HTTP requests",
    "https://docs.spring.io/spring-security/reference/servlet/authorization/authorize-http-requests.html"
   ],
   "short": "Left the admin area open",
   "near": "You looked at the right pair. The new rule is fine, but it comes too late."
  },
  {
   "id": "spring/turn-off-csrf-protection",
   "kind": "fine",
   "when": "An API for a phone app",
   "title": "Turn off CSRF protection",
   "why": "There are no cookies and no login page. Every request carries a token in the Authorization header.",
   "code": [
    [" ", "http"],
    ["+", "    .csrf(c -> c.disable())"],
    [" ", "    .sessionManagement(s -> s"],
    [" ", "        .sessionCreationPolicy(STATELESS))"],
    [" ", "    .oauth2ResourceServer(o -> o.jwt(withDefaults()));"]
   ],
   "head": "Scary line, right decision.",
   "told": [
    "This attack works because browsers attach cookies by themselves. Nothing attaches an Authorization header by itself, so there's nothing to steal a ride on.",
    "If you ever put that token in a cookie, turn the protection back on."
   ],
   "src": [
    "Spring Security docs: When to use CSRF protection",
    "https://docs.spring.io/spring-security/reference/features/exploits/csrf.html"
   ],
   "short": "No cookies, so no CSRF"
  },
  {
   "id": "spring/undo-the-payment-if-the-bank-is-down",
   "kind": "bad",
   "when": "A payment service",
   "title": "Undo the payment if the bank is down",
   "why": "@Transactional takes care of it. If the call fails, everything is rolled back.",
   "code": [
    ["+", "@Transactional", "x"],
    ["+", "public void pay(Order o) throws IOException {", "x2"],
    ["+", "    payments.save(new Payment(o));"],
    ["+", "    bank.charge(o);   // throws IOException"],
    ["+", "}"]
   ],
   "head": "The payment is saved, and nobody was charged.",
   "told": [
    "By default Spring only rolls back for unchecked exceptions. IOException is a checked one, so Spring commits.",
    "We ran it: the call failed and the row was still in the database. You need <code>@Transactional(rollbackFor = Exception.class)</code>."
   ],
   "src": [
    "Spring docs: Rolling back a declarative transaction",
    "https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/rolling-back.html"
   ],
   "short": "Saved a payment that never happened",
   "near": "That's it: the kind of exception is the problem."
  },
  {
   "id": "spring/hide-the-inner-method",
   "kind": "bad",
   "when": "A money transfer",
   "title": "Hide the inner method",
   "why": "Nobody outside needs it, so I made it private.",
   "code": [
    [" ", "@Service"],
    [" ", "class Transfers {"],
    [" ", "    public void run(Transfer t) { move(t); }"],
    [" ", ""],
    [" ", "    @Transactional"],
    ["-", "    public void move(Transfer t) { ... }"],
    ["+", "    private void move(Transfer t) { ... }", "x"],
    [" ", "}"]
   ],
   "head": "The annotation is just decoration.",
   "told": [
    "Spring can't wrap a private method, so there's no transaction, and it doesn't say so.",
    "We looked inside while it ran: no transaction. It was already broken before, too, because <code>run</code> calls it from inside the class. Put the annotation on <code>run</code>."
   ],
   "src": [
    "Spring docs: Method visibility and @Transactional",
    "https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html"
   ],
   "short": "Private, so no transaction"
  },
  {
   "id": "spring/keep-the-shopping-cart-in-a-service",
   "kind": "bad",
   "when": "A web shop",
   "title": "Keep the shopping cart in a service",
   "why": "No description was given.",
   "code": [
    [" ", "@Service"],
    [" ", "class Cart {"],
    ["+", "    private final List<Item> items = new ArrayList<>();", "x"],
    [" ", ""],
    [" ", "    public void add(Item item) { items.add(item); }"],
    [" ", "    public List<Item> all() { return items; }"],
    [" ", "}"]
   ],
   "head": "Everybody shares one cart.",
   "told": [
    "Spring makes one Cart for the whole app, not one per visitor.",
    "Ann added tea and Bob added milk. Bob's cart had both. Keep it in the session or in the database."
   ],
   "src": [
    "Spring docs: Bean scopes",
    "https://docs.spring.io/spring-framework/reference/core/beans/factory-scopes.html"
   ],
   "short": "One cart for all customers"
  },
  {
   "id": "spring/read-the-timeout-from-the-settings",
   "kind": "bad",
   "when": "A mail client",
   "title": "Read the timeout from the settings",
   "why": "No description was given.",
   "code": [
    [" ", "@Component"],
    [" ", "class MailClient {"],
    ["+", "    @Value(\"${mail.timeout}\") private int timeout;", "x2"],
    [" ", "    private final Connection connection;"],
    [" ", ""],
    [" ", "    MailClient() {"],
    ["+", "        connection = new Connection(timeout);", "x"],
    [" ", "    }"],
    [" ", "}"]
   ],
   "head": "The timeout is always 0.",
   "told": [
    "Spring can only fill in fields once the object exists, and the constructor runs before that.",
    "We printed it: 0 in the constructor, 30 afterwards. Make it a constructor parameter."
   ],
   "src": [
    "Spring docs: Using @Value",
    "https://docs.spring.io/spring-framework/reference/core/beans/annotation-config/value-annotations.html"
   ],
   "short": "Zero in the constructor",
   "near": "Right field. It's simply not filled in yet when the constructor uses it."
  },
  {
   "id": "spring/let-the-monitoring-tool-in",
   "kind": "bad",
   "when": "An online service",
   "title": "Let the monitoring tool in",
   "why": "It can't log in, so I opened its pages.",
   "code": [
    [" ", "http.authorizeHttpRequests(a -> a"],
    ["+", "    .requestMatchers(\"/actuator/**\").permitAll()", "x"],
    [" ", "    .anyRequest().authenticated());"],
    [" ", ""],
    [" ", "# application.properties"],
    ["+", "management.endpoints.web.exposure.include=*", "x2"]
   ],
   "head": "Anyone can download your app's memory.",
   "told": [
    "With everything exposed, these pages include settings, logs and a full memory dump, passwords and all.",
    "Open only <code>/actuator/health</code>, and expose only what you use. This one comes from the documentation."
   ],
   "src": [
    "Spring Boot docs: Actuator security",
    "https://docs.spring.io/spring-boot/reference/actuator/endpoints.html"
   ],
   "short": "Published the memory dump",
   "near": "Yes, those two lines together are the problem."
  },
  {
   "id": "spring/store-passwords-as-sha-256",
   "kind": "bad",
   "when": "A sign-up page",
   "title": "Store passwords as SHA-256",
   "why": "Never store them as plain text.",
   "code": [
    [" ", "String store(String password) {"],
    ["+", "    return sha256(password);", "x"],
    [" ", "}"]
   ],
   "head": "Better than plain text, and still not good.",
   "told": [
    "SHA-256 is made to be fast. After a leak, attackers can try billions of guesses a second.",
    "It also gives the same result for the same password, so they crack one and get everyone who used it. Use Spring's <code>PasswordEncoder</code> with bcrypt."
   ],
   "src": [
    "Spring Security docs: Password storage",
    "https://docs.spring.io/spring-security/reference/features/authentication/password-storage.html"
   ],
   "short": "Too fast to be safe"
  },
  {
   "id": "spring/cache-the-top-stories",
   "kind": "bad",
   "when": "A news page",
   "title": "Cache the top stories",
   "why": "No description was given.",
   "code": [
    [" ", "@Cacheable(\"top\")"],
    [" ", "public List<Story> top() { return stories.findTop(); }"],
    [" ", ""],
    [" ", "// in the controller"],
    [" ", "List<Story> list = news.top();"],
    ["+", "list.add(0, advert);", "x"]
   ],
   "head": "One more advert on every visit.",
   "told": [
    "The in-memory cache hands out the list itself, not a copy. Whatever you add stays in there for everyone.",
    "We added one thing, asked again, and it was still there. Copy it first, or return <code>List.copyOf(...)</code>."
   ],
   "src": [
    "Spring docs: Cache abstraction",
    "https://docs.spring.io/spring-framework/reference/integration/cache/annotations.html"
   ],
   "short": "Kept adding adverts"
  },
  {
   "id": "spring/send-it-every-monday-at-nine",
   "kind": "bad",
   "when": "A newsletter",
   "title": "Send it every Monday at nine",
   "why": "We run two servers, so it's safe if one goes down.",
   "code": [
    [" ", "@Component"],
    [" ", "class Newsletter {"],
    ["+", "    @Scheduled(cron = \"0 0 9 * * MON\")", "x"],
    [" ", "    void send() { mail.sendToAll(weekly()); }"],
    [" ", "}"]
   ],
   "head": "Everybody gets it twice.",
   "told": [
    "Each server has its own clock and its own scheduler, and neither knows about the other.",
    "Let one of them take a lock in the database first. ShedLock is a small library for exactly that."
   ],
   "src": [
    "Spring docs: Task scheduling",
    "https://docs.spring.io/spring-framework/reference/integration/scheduling.html"
   ],
   "short": "Sent the newsletter twice"
  },
  {
   "id": "spring/fix-the-cors-error",
   "kind": "bad",
   "when": "A web app with login cookies",
   "title": "Fix the CORS error",
   "why": "Now the front end can reach us from anywhere.",
   "code": [
    [" ", "registry.addMapping(\"/**\")"],
    ["+", "    .allowedOriginPatterns(\"*\")", "x"],
    ["+", "    .allowCredentials(true);", "x2"]
   ],
   "head": "Any website can act as your logged-in user.",
   "told": [
    "Together these say: every site may call us, and the browser should send the login cookie along.",
    "Spring refuses <code>allowedOrigins(\"*\")</code> with credentials for that reason. The patterns version gets around it. List your own addresses."
   ],
   "src": [
    "Spring docs: CORS",
    "https://docs.spring.io/spring-framework/reference/web/webmvc-cors.html"
   ],
   "short": "Trusted every website",
   "near": "Yes, it's the two together."
  },
  {
   "id": "spring/show-one-order",
   "kind": "bad",
   "when": "An order page",
   "title": "Show one order",
   "why": "Only logged-in users can get here.",
   "code": [
    [" ", "@GetMapping(\"/orders/{id}\")"],
    [" ", "Order one(@PathVariable Long id) {"],
    ["+", "    return orders.findById(id).orElseThrow();", "x"],
    [" ", "}"]
   ],
   "head": "Change the number, see someone else's order.",
   "told": [
    "Being logged in isn't the same as being allowed. Nothing checks whose order it is.",
    "It's one of the most common holes in real apps. Use <code>findByIdAndOwner(id, user)</code>."
   ],
   "src": [
    "OWASP: Insecure direct object references",
    "https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html"
   ],
   "short": "Showed other people's orders"
  },
  {
   "id": "spring/compare-passwords-with-matches",
   "kind": "fine",
   "when": "A login service",
   "title": "Compare passwords with matches",
   "why": "The hash is different every time.",
   "code": [
    ["-", "return encoder.encode(input).equals(user.getHash());"],
    ["+", "return encoder.matches(input, user.getHash());"]
   ],
   "head": "The old line could never work.",
   "told": [
    "bcrypt adds something random each time, so the same password gives a different hash. We ran it: not equal, but <code>matches</code> said true.",
    "matches reads the random part back out of the stored hash."
   ],
   "src": [
    "Spring Security docs: BCryptPasswordEncoder",
    "https://docs.spring.io/spring-security/reference/features/authentication/password-storage.html"
   ],
   "short": "matches is the right way"
  },
  {
   "id": "spring/return-404-when-it-isn-t-there",
   "kind": "fine",
   "when": "A product API",
   "title": "Return 404 when it isn't there",
   "why": "No description was given.",
   "code": [
    [" ", "@GetMapping(\"/products/{id}\")"],
    [" ", "ResponseEntity<Product> one(@PathVariable Long id) {"],
    ["-", "    Product p = products.findById(id).orElse(null);"],
    ["-", "    if (p == null) return ResponseEntity.notFound().build();"],
    ["-", "    return ResponseEntity.ok(p);"],
    ["+", "    return ResponseEntity.of(products.findById(id));"],
    [" ", "}"]
   ],
   "head": "One line does both.",
   "told": [
    "<code>ResponseEntity.of</code> takes an Optional: 200 with the content, or 404 when it's empty. We called both."
   ],
   "src": [
    "Spring docs: ResponseEntity.of",
    "https://docs.spring.io/spring-framework/docs/current/javadoc-api/org/springframework/http/ResponseEntity.html"
   ],
   "short": "Empty becomes 404"
  },
  {
   "id": "spring/collect-all-the-rules-automatically",
   "kind": "fine",
   "when": "A checkout",
   "title": "Collect all the rules automatically",
   "why": "No description was given.",
   "code": [
    [" ", "@Service"],
    [" ", "class RuleCheck {"],
    [" ", "    private final List<Rule> rules;"],
    [" ", ""],
    ["-", "    RuleCheck(AgeRule a, StockRule s) {"],
    ["-", "        this.rules = List.of(a, s);"],
    ["-", "    }"],
    ["+", "    RuleCheck(List<Rule> rules) { this.rules = rules; }"],
    [" ", "}"]
   ],
   "head": "Spring fills the list for you.",
   "told": [
    "Ask for a list, and you get every bean of that type. We had two rules, and got two.",
    "A new rule is included as soon as it's a component. If the order matters, add <code>@Order</code>."
   ],
   "src": [
    "Spring docs: Using @Autowired with collections",
    "https://docs.spring.io/spring-framework/reference/core/beans/annotation-config/autowired.html"
   ],
   "short": "A list of all rules"
  },
  {
   "id": "spring/mark-the-method-as-read-only",
   "kind": "fine",
   "when": "A report page",
   "title": "Mark the method as read-only",
   "why": "No description was given.",
   "code": [
    ["+", "@Transactional(readOnly = true)"],
    [" ", "public List<Order> lastMonth() {"],
    [" ", "    return orders.findSince(monthAgo());"],
    [" ", "}"]
   ],
   "head": "A small gain, and no harm.",
   "told": [
    "Hibernate skips checking the loaded objects for changes, and some databases can use a cheaper mode.",
    "It's a hint, not a lock. Don't count on it to stop a write."
   ],
   "src": [
    "Spring docs: @Transactional settings",
    "https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html"
   ],
   "short": "readOnly is a fair hint"
  },
  {
   "id": "spring/turn-it-into-a-record",
   "kind": "fine",
   "when": "A settings class",
   "title": "Turn it into a record",
   "why": "No description was given.",
   "code": [
    [" ", "@ConfigurationProperties(\"mail\")"],
    ["-", "public class MailSettings {"],
    ["-", "    private String host;"],
    ["-", "    private int port;"],
    ["-", "    // getters and setters, 20 lines"],
    ["-", "}"],
    ["+", "public record MailSettings(String host, int port) {}"]
   ],
   "head": "Works without a single setter.",
   "told": [
    "Spring Boot fills it in through the constructor. The settings can't be changed afterwards, which is what you want.",
    "You still have to register it, as before. This one comes from the documentation."
   ],
   "src": [
    "Spring Boot docs: Type-safe configuration",
    "https://docs.spring.io/spring-boot/reference/features/external-config.html"
   ],
   "short": "Records work for settings"
  },
  {
   "id": "spring/check-the-role-on-the-method-itself",
   "kind": "fine",
   "when": "A user API",
   "title": "Check the role on the method itself",
   "why": "No description was given.",
   "code": [
    [" ", "@Configuration"],
    ["+", "@EnableMethodSecurity"],
    [" ", "class SecurityConfig { ... }"],
    [" ", ""],
    [" ", "@Service"],
    [" ", "class Users {"],
    ["+", "    @PreAuthorize(\"hasRole('ADMIN')\")"],
    [" ", "    public void delete(Long id) { ... }"],
    [" ", "}"]
   ],
   "head": "Good, and safer than addresses alone.",
   "told": [
    "The check now runs no matter which page or job calls the method.",
    "Both halves are needed. Without <code>@EnableMethodSecurity</code>, the other line does nothing. This one comes from the documentation."
   ],
   "src": [
    "Spring Security docs: Method security",
    "https://docs.spring.io/spring-security/reference/servlet/authorization/method-security.html"
   ],
   "short": "Method checks are good"
  }
 ]
});
