add({
 "id": "sql",
 "name": "SQL",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them, except where the answer says it comes from the documentation.",
 "rounds": [
  {
   "id": "sql/find-the-people-without-a-manager",
   "kind": "bad",
   "when": "A company list",
   "title": "Find the people without a manager",
   "why": "No description was given.",
   "code": [
    [" ", "SELECT name FROM staff"],
    ["+", "WHERE manager = NULL;", "x"]
   ],
   "head": "Nobody. Not even the boss.",
   "told": [
    "NULL means \"unknown\", and nothing equals unknown, not even another unknown.",
    "We ran it on Postgres. Write <code>IS NULL</code>."
   ],
   "src": [
    "PostgreSQL docs: Comparison",
    "https://www.postgresql.org/docs/current/functions-comparison.html"
   ],
   "short": "Nothing equals NULL"
  },
  {
   "id": "sql/find-customers-who-never-ordered",
   "kind": "bad",
   "when": "A shop",
   "title": "Find customers who never ordered",
   "why": "Some old orders have no customer.",
   "code": [
    [" ", "SELECT name FROM customers"],
    ["+", "WHERE id NOT IN (SELECT customer_id FROM orders);", "x"]
   ],
   "head": "One order without a customer, and the list is empty.",
   "told": [
    "\"Is 7 not in this list?\" With an unknown in the list, the honest answer is \"don't know\", so nobody makes it through.",
    "We ran it with a single NULL. Use <code>NOT EXISTS</code>."
   ],
   "src": [
    "PostgreSQL docs: NOT IN",
    "https://www.postgresql.org/docs/current/functions-subquery.html#FUNCTIONS-SUBQUERY-NOTIN"
   ],
   "short": "One NULL emptied the list"
  },
  {
   "id": "sql/show-every-customer-and-their-paid-orders",
   "kind": "bad",
   "when": "A report",
   "title": "Show every customer, and their paid orders",
   "why": "LEFT JOIN keeps the ones without orders.",
   "code": [
    [" ", "SELECT c.name, o.total"],
    [" ", "FROM customers c"],
    [" ", "LEFT JOIN orders o ON o.customer_id = c.id"],
    ["+", "WHERE o.status = 'paid';", "x"]
   ],
   "head": "Customers without a paid order are gone.",
   "told": [
    "For them, status is NULL, and WHERE throws them right out again.",
    "We ran it. Move the check up into the join: <code>AND o.status = 'paid'</code>."
   ],
   "src": [
    "PostgreSQL docs: Outer joins",
    "https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN"
   ],
   "short": "The WHERE undid the join"
  },
  {
   "id": "sql/a-function-that-ends-one-session",
   "kind": "bad",
   "when": "A login system",
   "title": "A function that ends one session",
   "why": "No description was given.",
   "code": [
    [" ", "CREATE FUNCTION end_session(id int) RETURNS void"],
    [" ", "LANGUAGE sql AS $$"],
    ["+", "    DELETE FROM sessions WHERE id = id;", "x"],
    [" ", "$$;"]
   ],
   "head": "Everybody is logged out.",
   "told": [
    "Both ids mean the column. Every row has an id that equals itself.",
    "We ran it on Postgres with three sessions, and all three were gone. Call the parameter <code>p_id</code>."
   ],
   "src": [
    "PostgreSQL docs: Arguments for SQL functions",
    "https://www.postgresql.org/docs/current/xfunc-sql.html#XFUNC-SQL-FUNCTION-ARGUMENTS"
   ],
   "short": "Every id equals itself"
  },
  {
   "id": "sql/active-readers-in-paris-or-rome",
   "kind": "bad",
   "when": "A newsletter",
   "title": "Active readers in Paris or Rome",
   "why": "No description was given.",
   "code": [
    [" ", "SELECT email FROM readers"],
    ["+", "WHERE city = 'Paris' OR city = 'Rome' AND active;", "x"]
   ],
   "head": "Paris gets mail, active or not.",
   "told": [
    "AND goes before OR. So it's everyone in Paris, plus the active ones in Rome.",
    "We ran it. Add brackets, or write <code>city IN ('Paris', 'Rome') AND active</code>."
   ],
   "src": [
    "PostgreSQL docs: Operator precedence",
    "https://www.postgresql.org/docs/current/sql-syntax-lexical.html#SQL-PRECEDENCE"
   ],
   "short": "AND went first"
  },
  {
   "id": "sql/count-the-customers",
   "kind": "bad",
   "when": "A dashboard",
   "title": "Count the customers",
   "why": "Any column will do.",
   "code": [
    ["+", "SELECT count(phone) FROM customers;", "x"]
   ],
   "head": "Customers without a phone don't count.",
   "told": [
    "<code>count(phone)</code> counts the rows where there is a phone.",
    "We ran it with three customers and got 2. Use <code>count(*)</code>."
   ],
   "src": [
    "PostgreSQL docs: Aggregate functions",
    "https://www.postgresql.org/docs/current/functions-aggregate.html"
   ],
   "short": "No phone, no customer"
  },
  {
   "id": "sql/all-orders-from-january",
   "kind": "bad",
   "when": "A sales report",
   "title": "All orders from January",
   "why": "From the first to the 31st.",
   "code": [
    [" ", "SELECT sum(total) FROM orders"],
    ["+", "WHERE created_at BETWEEN '2026-01-01' AND '2026-01-31';", "x"]
   ],
   "head": "The last day is missing.",
   "told": [
    "created_at has a time as well, and 31 January without a time means midnight, at the start of the day.",
    "We ran it with an order at noon on the 31st. Write <code>&gt;= '2026-01-01' AND created_at &lt; '2026-02-01'</code>."
   ],
   "src": [
    "PostgreSQL wiki: Don't use BETWEEN with timestamps",
    "https://wiki.postgresql.org/wiki/Don%27t_Do_This#Don.27t_use_BETWEEN_.28especially_with_timestamps.29"
   ],
   "short": "January lost a day"
  },
  {
   "id": "sql/show-how-much-is-done",
   "kind": "bad",
   "when": "A course site",
   "title": "Show how much is done",
   "why": "No description was given.",
   "code": [
    ["+", "SELECT count(*) FILTER (WHERE done) / count(*) * 100 AS percent", "x"],
    [" ", "FROM lessons;"]
   ],
   "head": "0 percent, until the very last lesson.",
   "told": [
    "Two whole numbers, so 3 / 4 is 0. And 0 times 100 is still 0.",
    "We ran it on Postgres. Multiply by <code>100.0</code> first."
   ],
   "src": [
    "PostgreSQL docs: Mathematical operators",
    "https://www.postgresql.org/docs/current/functions-math.html"
   ],
   "short": "Stuck at zero percent"
  },
  {
   "id": "sql/show-the-products-page-by-page",
   "kind": "bad",
   "when": "A shop",
   "title": "Show the products page by page",
   "why": "Ten at a time.",
   "code": [
    [" ", "SELECT id, name FROM products"],
    ["+", "LIMIT 10 OFFSET 20;", "x"]
   ],
   "head": "Some products show up twice, others never.",
   "told": [
    "Without ORDER BY, the database may use any order it likes, and a different one next time.",
    "We ran it, changed one product, ran it again, and the page was different. Add <code>ORDER BY id</code>."
   ],
   "src": [
    "PostgreSQL docs: LIMIT and OFFSET",
    "https://www.postgresql.org/docs/current/queries-limit.html"
   ],
   "short": "Pages without an order"
  },
  {
   "id": "sql/add-up-card-and-cash-payments",
   "kind": "bad",
   "when": "Accounting",
   "title": "Add up card and cash payments",
   "why": "No description was given.",
   "code": [
    [" ", "SELECT sum(amount) FROM ("],
    [" ", "    SELECT amount FROM card_payments"],
    ["+", "    UNION", "x"],
    [" ", "    SELECT amount FROM cash_payments"],
    [" ", ") AS payments;"]
   ],
   "head": "Two people paid 20, and one of them doesn't count.",
   "told": [
    "UNION removes doubles. Two payments of the same amount look like one.",
    "We ran it with 20 and 20 and got 20. Use <code>UNION ALL</code>."
   ],
   "src": [
    "PostgreSQL docs: Combining queries",
    "https://www.postgresql.org/docs/current/queries-union.html"
   ],
   "short": "Threw away equal payments"
  },
  {
   "id": "sql/total-and-paid-per-invoice",
   "kind": "bad",
   "when": "An invoice list",
   "title": "Total and paid, per invoice",
   "why": "No description was given.",
   "code": [
    [" ", "SELECT i.id, sum(l.price) AS total, sum(p.amount) AS paid"],
    [" ", "FROM invoices i"],
    [" ", "JOIN lines l ON l.invoice_id = i.id"],
    ["+", "JOIN payments p ON p.invoice_id = i.id", "x"],
    [" ", "GROUP BY i.id;"]
   ],
   "head": "Two payments, and the total doubles.",
   "told": [
    "Every line is paired with every payment. Three lines and two payments make six rows, and it's all added up.",
    "We ran it: an invoice of 60 became 120. Add each one up in its own subquery first."
   ],
   "src": [
    "PostgreSQL docs: Joined tables",
    "https://www.postgresql.org/docs/current/tutorial-join.html"
   ],
   "short": "Every line, times every payment"
  },
  {
   "id": "sql/sort-by-house-number",
   "kind": "bad",
   "when": "A house list",
   "title": "Sort by house number",
   "why": "No description was given.",
   "code": [
    [" ", "-- house_number is text, because of 12a"],
    [" ", "SELECT street, house_number FROM houses"],
    ["+", "ORDER BY house_number;", "x"]
   ],
   "head": "1, 10, 100, 12a, 2.",
   "told": [
    "Text is sorted letter by letter, and \"10\" comes before \"2\".",
    "We ran it. Sort by the number at the front first, for example with <code>substring(house_number from '^\\d+')::int</code>."
   ],
   "src": [
    "PostgreSQL docs: Sorting rows",
    "https://www.postgresql.org/docs/current/queries-order.html"
   ],
   "short": "Ten before two"
  },
  {
   "id": "sql/start-with-a-condition-that-s-always-true",
   "kind": "fine",
   "when": "A search page",
   "title": "Start with a condition that's always true",
   "why": "No description was given.",
   "code": [
    [" ", "SELECT name FROM products"],
    ["+", "WHERE 1 = 1"],
    [" ", "  AND price < 50"],
    [" ", "  AND in_stock;"]
   ],
   "head": "Silly, harmless, and very common.",
   "told": [
    "Now every real condition starts with AND, which is handy when a program puts them together. The database throws it out.",
    "We ran it with and without: same rows."
   ],
   "src": [
    "PostgreSQL docs: The WHERE clause",
    "https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-WHERE"
   ],
   "short": "1 = 1 does no harm"
  },
  {
   "id": "sql/find-the-rows-that-really-changed",
   "kind": "fine",
   "when": "An address change",
   "title": "Find the rows that really changed",
   "why": "No description was given.",
   "code": [
    [" ", "SELECT id FROM people"],
    ["-", "WHERE old_city <> new_city"],
    ["+", "WHERE old_city IS DISTINCT FROM new_city;"]
   ],
   "head": "Long-winded, but it's the right one.",
   "told": [
    "The old line missed everyone whose city was empty before. This one treats NULL like a normal value.",
    "We ran both with a NULL in there."
   ],
   "src": [
    "PostgreSQL docs: IS DISTINCT FROM",
    "https://www.postgresql.org/docs/current/functions-comparison.html"
   ],
   "short": "IS DISTINCT FROM sees NULL"
  },
  {
   "id": "sql/count-open-and-closed-tickets-together",
   "kind": "fine",
   "when": "A dashboard",
   "title": "Count open and closed tickets together",
   "why": "No description was given.",
   "code": [
    ["-", "SELECT count(*) FROM tickets WHERE status = 'open';"],
    ["-", "SELECT count(*) FROM tickets WHERE status = 'closed';"],
    ["+", "SELECT count(*) FILTER (WHERE status = 'open')   AS open,"],
    ["+", "       count(*) FILTER (WHERE status = 'closed') AS closed"],
    ["+", "FROM tickets;"]
   ],
   "head": "One trip instead of two.",
   "told": [
    "FILTER decides row by row which count it belongs to. We ran both ways, with the same numbers."
   ],
   "src": [
    "PostgreSQL docs: Aggregate expressions",
    "https://www.postgresql.org/docs/current/sql-expressions.html#SYNTAX-AGGREGATES"
   ],
   "short": "FILTER counts separately"
  },
  {
   "id": "sql/select-the-number-one",
   "kind": "fine",
   "when": "A shop",
   "title": "Select the number one",
   "why": "One what?",
   "code": [
    [" ", "SELECT name FROM customers c"],
    [" ", "WHERE EXISTS ("],
    ["-", "    SELECT * FROM orders o WHERE o.customer_id = c.id"],
    ["+", "    SELECT 1 FROM orders o WHERE o.customer_id = c.id"],
    [" ", ");"]
   ],
   "head": "Nobody looks at it.",
   "told": [
    "EXISTS only wants to know if there's a row. What's in it doesn't matter. We ran it with *, with 1 and even with NULL."
   ],
   "src": [
    "PostgreSQL docs: EXISTS",
    "https://www.postgresql.org/docs/current/functions-subquery.html#FUNCTIONS-SUBQUERY-EXISTS"
   ],
   "short": "EXISTS doesn't look inside"
  },
  {
   "id": "sql/add-the-tag-if-it-isn-t-there",
   "kind": "fine",
   "when": "A tag system",
   "title": "Add the tag if it isn't there",
   "why": "No check beforehand.",
   "code": [
    ["+", "INSERT INTO tags (name) VALUES ('java')"],
    ["+", "ON CONFLICT (name) DO NOTHING;"]
   ],
   "head": "Better than checking first.",
   "told": [
    "Between checking and adding, somebody else could add it. Here the database does both in one go. The name does need a unique index.",
    "We ran it twice and got one row."
   ],
   "src": [
    "PostgreSQL docs: ON CONFLICT",
    "https://www.postgresql.org/docs/current/sql-insert.html#SQL-ON-CONFLICT"
   ],
   "short": "Added once, no matter what"
  },
  {
   "id": "sql/first-and-last-name-are-swapped",
   "kind": "fine",
   "when": "A contact list",
   "title": "First and last name are swapped",
   "why": "No need for a third column.",
   "code": [
    ["+", "UPDATE people"],
    ["+", "SET first_name = last_name,"],
    ["+", "    last_name  = first_name"],
    ["+", "WHERE id = 7;"]
   ],
   "head": "It really swaps them.",
   "told": [
    "All the right sides use the old row. In most programming languages you'd get the same name twice.",
    "We ran it on Postgres. MySQL does this one differently, so check there."
   ],
   "src": [
    "PostgreSQL docs: UPDATE",
    "https://www.postgresql.org/docs/current/sql-update.html"
   ],
   "short": "Swapping columns works"
  },
  {
   "id": "sql/delete-and-see-what-was-deleted",
   "kind": "fine",
   "when": "A cleanup job",
   "title": "Delete and see what was deleted",
   "why": "No description was given.",
   "code": [
    ["-", "SELECT * FROM carts WHERE updated_at < now() - interval '30 days';"],
    ["-", "DELETE  FROM carts WHERE updated_at < now() - interval '30 days';"],
    ["+", "DELETE FROM carts WHERE updated_at < now() - interval '30 days'"],
    ["+", "RETURNING *;"]
   ],
   "head": "One step, and nothing slips through.",
   "told": [
    "RETURNING hands you exactly the rows that went. With two steps, the list and the deletion could differ.",
    "We ran it on Postgres."
   ],
   "src": [
    "PostgreSQL docs: RETURNING",
    "https://www.postgresql.org/docs/current/dml-returning.html"
   ],
   "short": "RETURNING shows what went"
  },
  {
   "id": "sql/group-by-column-one",
   "kind": "fine",
   "when": "A statistics page",
   "title": "Group by column one",
   "why": "No description was given.",
   "code": [
    [" ", "SELECT date_trunc('month', created_at) AS month, count(*)"],
    [" ", "FROM orders"],
    ["-", "GROUP BY date_trunc('month', created_at)"],
    ["-", "ORDER BY date_trunc('month', created_at);"],
    ["+", "GROUP BY 1"],
    ["+", "ORDER BY 1;"]
   ],
   "head": "1 means the first column.",
   "told": [
    "It isn't the number one. Postgres takes it as \"the first thing in the SELECT\". We ran both.",
    "Swap the columns some day, and it follows along. That can surprise you."
   ],
   "src": [
    "PostgreSQL docs: GROUP BY",
    "https://www.postgresql.org/docs/current/sql-select.html#SQL-GROUPBY"
   ],
   "short": "1 is the first column"
  }
 ]
});
