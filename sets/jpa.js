add({
 "id": "jpa",
 "name": "Hibernate and JPA",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them, except where the answer says it comes from the documentation.",
 "rounds": [
  {
   "id": "jpa/let-customers-change-their-name",
   "kind": "fine",
   "when": "Customer settings",
   "title": "Let customers change their name",
   "why": "Find the customer, set the new name, done.",
   "code": [
    ["+", "@Transactional"],
    ["+", "public void rename(Long id, String name) {"],
    ["+", "    Customer c = customers.findById(id).orElseThrow();"],
    ["+", "    c.setName(name);"],
    ["+", "}"]
   ],
   "head": "It saves, even without save().",
   "told": [
    "Inside a transaction Hibernate watches the objects it loaded, and writes any changes at the end.",
    "We ran it and the new name was in the database. Take away <code>@Transactional</code> and nothing is saved."
   ],
   "src": [
    "Jakarta Persistence rules: Managed entities",
    "https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2"
   ],
   "short": "Saved without calling save()"
  },
  {
   "id": "jpa/count-all-items-sold",
   "kind": "bad",
   "when": "A sales report",
   "title": "Count all items sold",
   "why": "Loop over the orders and add up their items.",
   "code": [
    ["+", "@Transactional(readOnly = true)"],
    ["+", "public int itemsSold() {"],
    ["+", "    int n = 0;"],
    ["+", "    for (Order o : orders.findAll())", "x2"],
    ["+", "        n += o.getItems().size();", "x"],
    ["+", "    return n;"],
    ["+", "}"]
   ],
   "head": "One extra query for every single order.",
   "told": [
    "The items aren't loaded with the orders, so each <code>getItems().size()</code> goes back to the database.",
    "We had 5 orders and counted 6 queries. With 10,000 orders it's 10,001. On your laptop you'd never notice. Ask the database to count instead."
   ],
   "src": [
    "Vlad Mihalcea: The N+1 query problem",
    "https://vladmihalcea.com/n-plus-1-query-problem/"
   ],
   "short": "One query per order",
   "near": "Right place. The loop is innocent, but the line inside it isn't."
  },
  {
   "id": "jpa/save-the-customer-together-with-the-order",
   "kind": "bad",
   "when": "A web shop",
   "title": "Save the customer together with the order",
   "why": "Saves us calling save() twice.",
   "code": [
    [" ", "@Entity"],
    [" ", "class Order {"],
    ["-", "    @ManyToOne"],
    ["+", "    @ManyToOne(cascade = CascadeType.ALL)", "x"],
    [" ", "    Customer customer;"],
    [" ", "}"]
   ],
   "head": "Deleting an order deletes the customer.",
   "told": [
    "ALL means all, and that includes delete. The order goes, and it takes its customer with it.",
    "We deleted one order and went from 6 customers to 5. Use only <code>PERSIST</code>, or save the customer yourself."
   ],
   "src": [
    "Jakarta Persistence rules: Cascading",
    "https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2"
   ],
   "short": "Deleted customers with their orders"
  },
  {
   "id": "jpa/link-a-comment-to-its-post-without-loading-the-p",
   "kind": "fine",
   "when": "A comments section",
   "title": "Link a comment to its post without loading the post",
   "why": "We only have the post's id, and that's all we need.",
   "code": [
    [" ", "public void add(Long postId, String text) {"],
    [" ", "    Comment c = new Comment(text);"],
    ["-", "    c.setPost(posts.findById(postId).orElseThrow());"],
    ["+", "    c.setPost(posts.getReferenceById(postId));"],
    [" ", "    comments.save(c);"],
    [" ", "}"]
   ],
   "head": "It works, and saves a query.",
   "told": [
    "This gives you a stand-in object that only knows its id. That's enough to fill in the foreign key. We counted: 0 queries for it.",
    "If the post doesn't exist, a foreign key in the database will stop you. Without one, nothing will."
   ],
   "src": [
    "Spring Data JPA docs: JpaRepository",
    "https://docs.spring.io/spring-data/jpa/docs/current/api/org/springframework/data/jpa/repository/JpaRepository.html"
   ],
   "short": "A reference is enough to link"
  },
  {
   "id": "jpa/add-equals-and-hashcode-to-tag",
   "kind": "bad",
   "when": "A tagging feature",
   "title": "Add equals and hashCode to Tag",
   "why": "Two tags are the same if they have the same id. My IDE generated it.",
   "code": [
    [" ", "@Entity"],
    [" ", "class Tag {"],
    [" ", "    @Id @GeneratedValue Long id;"],
    [" ", ""],
    ["+", "    @Override public boolean equals(Object o) {"],
    ["+", "        return o instanceof Tag t && Objects.equals(id, t.id);", "x2"],
    ["+", "    }"],
    ["+", "    @Override public int hashCode() {"],
    ["+", "        return Objects.hash(id);", "x"],
    ["+", "    }"],
    [" ", "}"]
   ],
   "head": "Saved tags vanish from their own set.",
   "told": [
    "A new tag has no id yet. Put it in a HashSet, then save it: it gets an id, its hash changes, and the set looks in the wrong place.",
    "We tried it. The same object, still in the set, and <code>set.contains(tag)</code> said false."
   ],
   "src": [
    "Vlad Mihalcea: equals and hashCode with JPA",
    "https://vladmihalcea.com/the-best-way-to-implement-equals-hashcode-and-tostring-with-jpa-and-hibernate/"
   ],
   "short": "Tags got lost in their own set",
   "near": "Close enough. The id is the problem, because it changes when you save."
  },
  {
   "id": "jpa/fix-the-lazyinitializationexception",
   "kind": "bad",
   "when": "A staff list",
   "title": "Fix the LazyInitializationException",
   "why": "Load the department together with the employee.",
   "code": [
    [" ", "@Entity"],
    [" ", "class Employee {"],
    ["-", "    @ManyToOne(fetch = FetchType.LAZY)"],
    ["+", "    @ManyToOne(fetch = FetchType.EAGER)", "x"],
    [" ", "    Department department;"],
    [" ", "}"]
   ],
   "head": "The error is gone. So is the speed.",
   "told": [
    "Now every query for employees loads departments too, everywhere, needed or not. And often one by one.",
    "We loaded 4 employees and counted 5 queries. Keep it lazy, and use a <code>join fetch</code> where you need it."
   ],
   "src": [
    "Vlad Mihalcea: Eager fetching is a code smell",
    "https://vladmihalcea.com/eager-fetching-is-a-code-smell/"
   ],
   "short": "Loaded everything, always"
  },
  {
   "id": "jpa/add-a-status-between-new-and-paid",
   "kind": "bad",
   "when": "An order system",
   "title": "Add a status between NEW and PAID",
   "why": "No description was given.",
   "code": [
    ["-", "enum Status { NEW, PAID }"],
    ["+", "enum Status { NEW, WAITING, PAID }", "x"],
    [" ", ""],
    [" ", "@Entity"],
    [" ", "class Order {"],
    [" ", "    Status status;", "x2"],
    [" ", "}"]
   ],
   "head": "Every paid order is now waiting.",
   "told": [
    "By default the database stores the position, not the name. PAID was 1, and now 1 means WAITING.",
    "We looked in the table, and it said 1. Use <code>@Enumerated(EnumType.STRING)</code>, before you need it."
   ],
   "src": [
    "Jakarta Persistence rules: Enumerated",
    "https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2"
   ],
   "short": "Paid orders were waiting again",
   "near": "That's the cause. It's stored as a number."
  },
  {
   "id": "jpa/show-the-number-of-customers",
   "kind": "bad",
   "when": "A dashboard",
   "title": "Show the number of customers",
   "why": "No description was given.",
   "code": [
    [" ", "long customerCount() {"],
    ["+", "    return customers.findAll().size();", "x"],
    [" ", "}"]
   ],
   "head": "It loads every customer to count them.",
   "told": [
    "With ten customers you don't notice. With a million, the server runs out of memory for the sake of one number.",
    "<code>customers.count()</code> asks the database, and gets one number back."
   ],
   "src": [
    "Spring Data JPA docs: CrudRepository",
    "https://docs.spring.io/spring-data/commons/docs/current/api/org/springframework/data/repository/CrudRepository.html"
   ],
   "short": "Loaded a million to count them"
  },
  {
   "id": "jpa/search-customers-by-name",
   "kind": "bad",
   "when": "A search box",
   "title": "Search customers by name",
   "why": "No description was given.",
   "code": [
    [" ", "List<Customer> search(String name) {"],
    [" ", "    return em.createQuery("],
    ["+", "        \"from Customer c where c.name = '\" + name + \"'\",", "x"],
    [" ", "        Customer.class).getResultList();"],
    [" ", "}"]
   ],
   "head": "The right search text returns everyone.",
   "told": [
    "It isn't SQL, but the hole is the same: what the user types becomes part of the query.",
    "We searched for <code>x' or '1'='1</code> and got every row. Use <code>:name</code> and <code>setParameter</code>."
   ],
   "src": [
    "OWASP: Query parameterization",
    "https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html"
   ],
   "short": "Handed out all customers"
  },
  {
   "id": "jpa/let-hibernate-create-the-tables",
   "kind": "bad",
   "when": "A new server",
   "title": "Let Hibernate create the tables",
   "why": "So nobody has to run scripts by hand.",
   "code": [
    [" ", "# application.properties"],
    ["+", "spring.jpa.hibernate.ddl-auto=create", "x"]
   ],
   "head": "Every restart empties the database.",
   "told": [
    "<code>create</code> doesn't mean \"if they're missing\". It drops the tables and makes new ones, each time the app starts.",
    "Fine for tests. For real data, use Flyway or Liquibase, and set this to <code>validate</code>."
   ],
   "src": [
    "Spring Boot docs: Database initialization",
    "https://docs.spring.io/spring-boot/how-to/data-initialization.html"
   ],
   "short": "Deleted everything on restart"
  },
  {
   "id": "jpa/raise-all-prices-then-show-one",
   "kind": "bad",
   "when": "A price update",
   "title": "Raise all prices, then show one",
   "why": "No description was given.",
   "code": [
    [" ", "@Modifying"],
    [" ", "@Query(\"update Product p set p.price = p.price * 1.1\")"],
    [" ", "void raiseAll();"],
    [" ", ""],
    [" ", "@Transactional"],
    [" ", "public Product raiseAndShow(Long id) {"],
    [" ", "    Product p = products.findById(id).get();"],
    [" ", "    products.raiseAll();"],
    ["+", "    return products.findById(id).get();", "x"],
    [" ", "}"]
   ],
   "head": "It shows the old price.",
   "told": [
    "The update goes straight to the database. Hibernate still has the product in memory, and gives you that one.",
    "We ran it and got the old value. Use <code>@Modifying(clearAutomatically = true)</code>."
   ],
   "src": [
    "Spring Data JPA docs: Modifying queries",
    "https://docs.spring.io/spring-data/jpa/reference/jpa/query-methods.html"
   ],
   "short": "Showed the old price"
  },
  {
   "id": "jpa/add-a-comment-to-a-post",
   "kind": "bad",
   "when": "A blog",
   "title": "Add a comment to a post",
   "why": "No description was given.",
   "code": [
    [" ", "@OneToMany(mappedBy = \"post\", cascade = ALL)"],
    [" ", "List<Comment> comments;"],
    [" ", ""],
    [" ", "void addComment(Post post, Comment comment) {"],
    ["+", "    post.getComments().add(comment);", "x"],
    [" ", "    posts.save(post);"],
    [" ", "}"]
   ],
   "head": "The comment is saved, but belongs to nobody.",
   "told": [
    "<code>mappedBy</code> means the other side is in charge. Only <code>comment.setPost(post)</code> fills in the column.",
    "We looked in the table: the row was there, and its post was null. Set both sides."
   ],
   "src": [
    "Vlad Mihalcea: One-to-many",
    "https://vladmihalcea.com/the-best-way-to-map-a-onetomany-association-with-jpa-and-hibernate/"
   ],
   "short": "Comments without a post"
  },
  {
   "id": "jpa/add-tostring-to-help-with-logging",
   "kind": "bad",
   "when": "A library",
   "title": "Add toString to help with logging",
   "why": "No description was given.",
   "code": [
    [" ", "class Author {"],
    [" ", "    @OneToMany(mappedBy = \"author\") List<Book> books;"],
    ["+", "    public String toString() { return \"Author \" + books; }", "x"],
    [" ", "}"],
    [" ", "class Book {"],
    [" ", "    @ManyToOne Author author;"],
    ["+", "    public String toString() { return \"Book \" + author; }", "x2"],
    [" ", "}"]
   ],
   "head": "One log line brings it down.",
   "told": [
    "The author prints the books, each book prints its author, who prints the books.",
    "We ran it and got a StackOverflowError. Leave the relations out. Lombok's <code>@Data</code> does this to you as well."
   ],
   "src": [
    "Vlad Mihalcea: toString with JPA",
    "https://vladmihalcea.com/the-best-way-to-implement-equals-hashcode-and-tostring-with-jpa-and-hibernate/"
   ],
   "short": "Printed itself forever",
   "near": "Either one. Together they go round in circles."
  },
  {
   "id": "jpa/replace-the-ingredients-with-the-new-ones",
   "kind": "bad",
   "when": "A recipe editor",
   "title": "Replace the ingredients with the new ones",
   "why": "No description was given.",
   "code": [
    [" ", "@OneToMany(cascade = ALL, orphanRemoval = true)"],
    [" ", "List<Ingredient> ingredients;"],
    [" ", ""],
    [" ", "void update(Recipe r, List<Ingredient> fresh) {"],
    ["+", "    r.setIngredients(fresh);", "x"],
    [" ", "}"]
   ],
   "head": "Hibernate throws an exception.",
   "told": [
    "It watches that exact list to know what to delete. Swap in another one, and it has lost track.",
    "We ran it: \"A collection with orphan deletion was no longer referenced\". Use <code>clear()</code> and <code>addAll(fresh)</code> on the old list."
   ],
   "src": [
    "Jakarta Persistence rules: OneToMany",
    "https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2"
   ],
   "short": "Swapped the list it was watching"
  },
  {
   "id": "jpa/stop-two-people-from-overwriting-each-other",
   "kind": "fine",
   "when": "A ticket office",
   "title": "Stop two people from overwriting each other",
   "why": "No description was given.",
   "code": [
    [" ", "@Entity"],
    [" ", "class Ticket {"],
    [" ", "    @Id Long id;"],
    ["+", "    @Version int version;"],
    [" ", "    String owner;"],
    [" ", "}"]
   ],
   "head": "One line, real protection.",
   "told": [
    "Hibernate checks the number on every save, and raises it. If someone was faster, your save fails instead of erasing theirs.",
    "We changed the same row twice, and the second one was refused. You still have to tell the user kindly."
   ],
   "src": [
    "Vlad Mihalcea: Optimistic locking",
    "https://vladmihalcea.com/optimistic-locking-version-property-jpa-hibernate/"
   ],
   "short": "@Version protects updates"
  },
  {
   "id": "jpa/check-if-the-email-is-taken",
   "kind": "fine",
   "when": "A sign-up form",
   "title": "Check if the email is taken",
   "why": "No description was given.",
   "code": [
    ["-", "return users.findByEmail(email).isPresent();"],
    ["+", "return users.existsByEmail(email);"]
   ],
   "head": "Same answer, less work.",
   "told": [
    "It asks \"is there one?\" without loading the user. Spring makes the query from the name. We ran it.",
    "Two people can still sign up at the same second, so you need a unique rule in the database too."
   ],
   "src": [
    "Spring Data JPA docs: Query methods",
    "https://docs.spring.io/spring-data/jpa/reference/jpa/query-methods.html"
   ],
   "short": "existsBy is enough"
  },
  {
   "id": "jpa/make-the-empty-constructor-protected",
   "kind": "fine",
   "when": "A customer entity",
   "title": "Make the empty constructor protected",
   "why": "Only Hibernate needs it.",
   "code": [
    [" ", "@Entity"],
    [" ", "class Customer {"],
    ["-", "    public Customer() {}"],
    ["+", "    protected Customer() {}"],
    [" ", ""],
    [" ", "    public Customer(String name) { this.name = name; }"],
    [" ", "}"]
   ],
   "head": "Hibernate can still use it.",
   "told": [
    "The rules say public or protected. So the rest of your code has to give a name.",
    "Private is outside the rules, even if it sometimes works."
   ],
   "src": [
    "Jakarta Persistence rules: The entity class",
    "https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2"
   ],
   "short": "protected is allowed"
  },
  {
   "id": "jpa/load-authors-and-books-in-one-query",
   "kind": "fine",
   "when": "An author list",
   "title": "Load authors and books in one query",
   "why": "No description was given.",
   "code": [
    ["-", "List<Author> findAll();"],
    ["+", "@Query(\"select distinct a from Author a join fetch a.books\")"],
    ["+", "List<Author> withBooks();"]
   ],
   "head": "That's the cure for too many queries.",
   "told": [
    "Everything comes back in one go. We counted: 1 query.",
    "Two things to know: authors without books are left out, unless you write <code>left join fetch</code>. And don't combine it with paging."
   ],
   "src": [
    "Vlad Mihalcea: The N+1 query problem",
    "https://vladmihalcea.com/n-plus-1-query-problem/"
   ],
   "short": "join fetch does it in one"
  },
  {
   "id": "jpa/load-only-the-names",
   "kind": "fine",
   "when": "A drop-down list",
   "title": "Load only the names",
   "why": "No description was given.",
   "code": [
    ["+", "interface NameOnly { String getName(); }"],
    [" ", ""],
    [" ", "interface Customers extends JpaRepository<Customer, Long> {"],
    ["+", "    List<NameOnly> findByActiveTrue();"],
    [" ", "}"]
   ],
   "head": "An interface nobody implements, and it works.",
   "told": [
    "Spring makes the class for you, and only reads the columns you asked for. We ran one like it.",
    "Good for lists. For changing things, load the real entity."
   ],
   "src": [
    "Spring Data JPA docs: Projections",
    "https://docs.spring.io/spring-data/jpa/reference/repositories/projections.html"
   ],
   "short": "Projections are real"
  },
  {
   "id": "jpa/make-the-customer-load-only-when-needed",
   "kind": "fine",
   "when": "An invoice",
   "title": "Make the customer load only when needed",
   "why": "No description was given.",
   "code": [
    [" ", "@Entity"],
    [" ", "class Invoice {"],
    ["-", "    @ManyToOne"],
    ["+", "    @ManyToOne(fetch = FetchType.LAZY)"],
    [" ", "    Customer customer;"],
    [" ", "}"]
   ],
   "head": "A good habit.",
   "told": [
    "Without it, <code>@ManyToOne</code> always loads the other side, whether you use it or not.",
    "You may now see a LazyInitializationException somewhere. That's the spot where you should ask for the customer in the query."
   ],
   "src": [
    "Vlad Mihalcea: Eager fetching is a code smell",
    "https://vladmihalcea.com/eager-fetching-is-a-code-smell/"
   ],
   "short": "LAZY is the better default"
  }
 ]
});
