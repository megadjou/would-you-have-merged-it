add({
 "id": "jpa",
 "name": "Hibernate and JPA",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them against a real database.",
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
  }
 ]
});
