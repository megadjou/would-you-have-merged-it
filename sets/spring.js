add({
 "id": "spring",
 "name": "Spring and Spring Security",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them in a real Spring Boot app.",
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
  }
 ]
});
