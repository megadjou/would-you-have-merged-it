add({
 "id": "ruby",
 "name": "Ruby",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them, except where the answer says it comes from the documentation.",
 "rounds": [
  {
   "id": "ruby/create-three-empty-rows",
   "kind": "bad",
   "when": "A game board",
   "title": "Create three empty rows",
   "why": "No description was given.",
   "code": [
    ["+", "board = Array.new(3, [])", "x"],
    [" ", "board[0] << \"X\""]
   ],
   "head": "The X is in all three rows.",
   "told": [
    "That's one row, listed three times.",
    "We ran it: [[\"X\"], [\"X\"], [\"X\"]]. With a block you get a new one each time: <code>Array.new(3) { [] }</code>."
   ],
   "src": [
    "Ruby docs: Array.new",
    "https://docs.ruby-lang.org/en/3.4/Array.html#method-c-new"
   ],
   "short": "One row, three times"
  },
  {
   "id": "ruby/group-people-by-city",
   "kind": "bad",
   "when": "A contact list",
   "title": "Group people by city",
   "why": "Every city starts with an empty list.",
   "code": [
    ["+", "cities = Hash.new([])", "x"],
    [" ", "people.each { |p| cities[p.city] << p.name }"],
    [" ", "cities.each { |city, names| puts \"#{city}: #{names}\" }"]
   ],
   "head": "It prints nothing.",
   "told": [
    "Everyone lands in the one default list, and no city is ever stored.",
    "We ran it, and the hash was empty. Use <code>Hash.new { |h, k| h[k] = [] }</code>."
   ],
   "src": [
    "Ruby docs: Hash default",
    "https://docs.ruby-lang.org/en/3.4/Hash.html"
   ],
   "short": "Everyone in the default"
  },
  {
   "id": "ruby/remove-double-addresses",
   "kind": "bad",
   "when": "A mailing list",
   "title": "Remove double addresses",
   "why": "No description was given.",
   "code": [
    ["+", "emails = emails.uniq!", "x"],
    [" ", "emails.each { |e| send_to(e) }"]
   ],
   "head": "It crashes on a clean list.",
   "told": [
    "With the <code>!</code>, you get nil back when there was nothing to remove.",
    "We ran it on a list without doubles. Use <code>uniq</code>, or don't assign the result."
   ],
   "src": [
    "Ruby docs: Array#uniq!",
    "https://docs.ruby-lang.org/en/3.4/Array.html#method-i-uniq-21"
   ],
   "short": "Nothing to do gave nil"
  },
  {
   "id": "ruby/never-let-the-job-stop",
   "kind": "bad",
   "when": "A background job",
   "title": "Never let the job stop",
   "why": "Catch everything, log it, go on.",
   "code": [
    [" ", "loop do"],
    [" ", "  begin"],
    [" ", "    work"],
    ["+", "  rescue Exception => e", "x"],
    [" ", "    log(e.message)"],
    [" ", "  end"],
    [" ", "end"]
   ],
   "head": "Now you can't stop it either.",
   "told": [
    "Exception is the parent of everything, Ctrl+C and exit included. They get logged, and on it goes.",
    "We ran it and sent it an interrupt. Write <code>rescue => e</code>, which only takes ordinary errors."
   ],
   "src": [
    "Ruby docs: Exception",
    "https://docs.ruby-lang.org/en/3.4/Exception.html"
   ],
   "short": "Ctrl+C got logged"
  },
  {
   "id": "ruby/show-the-cart-only-if-there-s-something-in-it",
   "kind": "bad",
   "when": "A shop",
   "title": "Show the cart only if there's something in it",
   "why": "No description was given.",
   "code": [
    ["+", "if cart.items.count", "x"],
    [" ", "  show_cart"],
    [" ", "end"]
   ],
   "head": "It always shows.",
   "told": [
    "In Ruby, 0 is true. Only nil and false are false.",
    "We ran it with an empty cart. Ask <code>cart.items.any?</code>."
   ],
   "src": [
    "Ruby FAQ: Truthy values",
    "https://docs.ruby-lang.org/en/3.4/syntax/control_expressions_rdoc.html"
   ],
   "short": "Zero is true"
  },
  {
   "id": "ruby/both-checks-must-pass",
   "kind": "bad",
   "when": "A signup form",
   "title": "Both checks must pass",
   "why": "Reads like a sentence.",
   "code": [
    ["+", "ok = valid_email and strong_password", "x"],
    [" ", "create_account if ok"]
   ],
   "head": "Weak passwords get in.",
   "told": [
    "<code>and</code> comes after <code>=</code>. So it means: ok is valid_email. And then the password, for nobody.",
    "We ran it with a good email and a weak password. Use <code>&amp;&amp;</code>."
   ],
   "src": [
    "Ruby docs: Operator precedence",
    "https://docs.ruby-lang.org/en/3.4/syntax/precedence_rdoc.html"
   ],
   "short": "Only checked the email"
  },
  {
   "id": "ruby/work-out-the-slices-per-person",
   "kind": "bad",
   "when": "A pizza calculator",
   "title": "Work out the slices per person",
   "why": "No description was given.",
   "code": [
    [" ", "slices = 10"],
    [" ", "people = 4"],
    ["+", "puts \"#{slices / people} slices each\"", "x"]
   ],
   "head": "2 each, and two slices vanish.",
   "told": [
    "Two whole numbers give a whole number, always rounded down.",
    "We ran it. Use <code>slices.fdiv(people)</code> for 2.5."
   ],
   "src": [
    "Ruby docs: Integer#/",
    "https://docs.ruby-lang.org/en/3.4/Integer.html#method-i-2F"
   ],
   "short": "Half a slice went missing"
  },
  {
   "id": "ruby/three-tickets-at-5-euros",
   "kind": "bad",
   "when": "A ticket shop",
   "title": "Three tickets at 5 euros",
   "why": "The price comes from the form.",
   "code": [
    [" ", "price = params[\"price\"]"],
    ["+", "total = price * 3", "x"],
    [" ", "puts \"Total: #{total}\""]
   ],
   "head": "Total: 555.",
   "told": [
    "What comes from a form is text, and text times 3 is that text three times.",
    "We ran it. Use <code>Integer(price)</code>, which also complains about nonsense."
   ],
   "src": [
    "Ruby docs: String#*",
    "https://docs.ruby-lang.org/en/3.4/String.html#method-i-2A"
   ],
   "short": "Five times three is 555"
  },
  {
   "id": "ruby/copy-the-order-then-add-a-gift",
   "kind": "bad",
   "when": "An order system",
   "title": "Copy the order, then add a gift",
   "why": "No description was given.",
   "code": [
    ["+", "copy = order.dup", "x"],
    [" ", "copy[:items] << \"Sticker\""],
    [" ", "ship(copy)"],
    [" ", "bill(order)"]
   ],
   "head": "The sticker is on the bill too.",
   "told": [
    "dup only copies the outside. Both orders still share one list of items.",
    "We ran it. Copy the list as well, or use <code>Marshal.load(Marshal.dump(order))</code>."
   ],
   "src": [
    "Ruby docs: Object#dup",
    "https://docs.ruby-lang.org/en/3.4/Object.html#method-i-dup"
   ],
   "short": "They shared the list"
  },
  {
   "id": "ruby/let-people-change-their-name",
   "kind": "bad",
   "when": "A user profile",
   "title": "Let people change their name",
   "why": "No description was given.",
   "code": [
    [" ", "class User"],
    [" ", "  attr_accessor :name"],
    [" ", ""],
    [" ", "  def rename(new_name)"],
    ["+", "    name = new_name", "x"],
    [" ", "    save"],
    [" ", "  end"],
    [" ", "end"]
   ],
   "head": "The name never changes.",
   "told": [
    "This makes a new local variable called name, and forgets it a line later.",
    "We ran it. Ruby needs <code>self.name = new_name</code> here."
   ],
   "src": [
    "Ruby docs: Calling setter methods",
    "https://docs.ruby-lang.org/en/3.4/syntax/assignment_rdoc.html"
   ],
   "short": "Set a variable, not the name"
  },
  {
   "id": "ruby/remove-the-finished-tasks",
   "kind": "bad",
   "when": "A to-do list",
   "title": "Remove the finished tasks",
   "why": "No description was given.",
   "code": [
    [" ", "tasks.each do |task|"],
    ["+", "  tasks.delete(task) if task.done", "x"],
    [" ", "end"]
   ],
   "head": "Two finished in a row, and one stays.",
   "told": [
    "Delete one and the rest move up, so the loop steps right over the next.",
    "We ran it with three finished tasks and one was left. No error. Use <code>tasks.reject!(&amp;:done)</code>."
   ],
   "src": [
    "Ruby docs: Array#reject!",
    "https://docs.ruby-lang.org/en/3.4/Array.html#method-i-reject-21"
   ],
   "short": "Stepped over one"
  },
  {
   "id": "ruby/hide-the-method-with-the-key",
   "kind": "bad",
   "when": "A payment class",
   "title": "Hide the method with the key",
   "why": "Everything under private is private.",
   "code": [
    [" ", "class Payment"],
    [" ", "  private"],
    [" ", ""],
    ["+", "  def self.secret_key", "x"],
    [" ", "    ENV[\"PAYMENT_KEY\"]"],
    [" ", "  end"],
    [" ", "end"]
   ],
   "head": "Not this one.",
   "told": [
    "<code>private</code> doesn't count for methods that start with self. Anyone can call <code>Payment.secret_key</code>.",
    "We ran it from outside and got the key. Use <code>private_class_method :secret_key</code>."
   ],
   "src": [
    "Ruby docs: private_class_method",
    "https://docs.ruby-lang.org/en/3.4/Module.html#method-i-private_class_method"
   ],
   "short": "private didn't count here"
  },
  {
   "id": "ruby/use-a-default-color",
   "kind": "fine",
   "when": "A settings file",
   "title": "Use a default color",
   "why": "No description was given.",
   "code": [
    ["-", "if color.nil?"],
    ["-", "  color = \"blue\""],
    ["-", "end"],
    ["+", "color ||= \"blue\""]
   ],
   "head": "Same thing, shorter.",
   "told": [
    "It only assigns when there's nothing yet. We ran it with nil and with \"red\".",
    "Careful with true and false: a false would be replaced as well."
   ],
   "src": [
    "Ruby docs: Abbreviated assignment",
    "https://docs.ruby-lang.org/en/3.4/syntax/assignment_rdoc.html"
   ],
   "short": "||= fills in a default"
  },
  {
   "id": "ruby/turn-the-condition-around",
   "kind": "fine",
   "when": "A login page",
   "title": "Turn the condition around",
   "why": "No description was given.",
   "code": [
    ["-", "if !user.blocked"],
    ["+", "unless user.blocked"],
    [" ", "  welcome(user)"],
    [" ", "end"]
   ],
   "head": "Reads backwards, works fine.",
   "told": [
    "unless is if not. We ran it both ways.",
    "Just don't add an else to it. Nobody can follow that."
   ],
   "src": [
    "Ruby docs: unless",
    "https://docs.ruby-lang.org/en/3.4/syntax/control_expressions_rdoc.html"
   ],
   "short": "unless means if not"
  },
  {
   "id": "ruby/remove-return",
   "kind": "fine",
   "when": "A tax calculator",
   "title": "Remove return",
   "why": "No description was given.",
   "code": [
    [" ", "def with_tax(price)"],
    ["-", "  return price * 1.2"],
    ["+", "  price * 1.2"],
    [" ", "end"]
   ],
   "head": "The last line is the answer.",
   "told": [
    "A Ruby method gives back whatever it worked out last. We ran it."
   ],
   "src": [
    "Ruby docs: Return values",
    "https://docs.ruby-lang.org/en/3.4/syntax/methods_rdoc.html"
   ],
   "short": "No return needed"
  },
  {
   "id": "ruby/add-amp-before-every-dot",
   "kind": "fine",
   "when": "A delivery page",
   "title": "Add &amp; before every dot",
   "why": "Is that a typo?",
   "code": [
    ["-", "city = user.address.city"],
    ["+", "city = user&.address&.city"]
   ],
   "head": "Not a typo.",
   "told": [
    "It stops at the first nil and gives you nil, instead of crashing. We ran it without a user."
   ],
   "src": [
    "Ruby docs: Safe navigation",
    "https://docs.ruby-lang.org/en/3.4/syntax/calling_methods_rdoc.html"
   ],
   "short": "&amp;. handles nil"
  },
  {
   "id": "ruby/don-t-check-for-nil",
   "kind": "fine",
   "when": "A tag cloud",
   "title": "Don't check for nil",
   "why": "No description was given.",
   "code": [
    ["-", "if tags.nil?"],
    ["-", "  list = []"],
    ["-", "else"],
    ["-", "  list = tags.to_a"],
    ["-", "end"],
    ["+", "list = tags.to_a"]
   ],
   "head": "Even nil can do this.",
   "told": [
    "<code>nil.to_a</code> is an empty list. nil also has to_s and to_i. We ran it."
   ],
   "src": [
    "Ruby docs: NilClass#to_a",
    "https://docs.ruby-lang.org/en/3.4/NilClass.html#method-i-to_a"
   ],
   "short": "nil becomes an empty list"
  },
  {
   "id": "ruby/drop-the-quotes-and-commas",
   "kind": "fine",
   "when": "A calendar",
   "title": "Drop the quotes and commas",
   "why": "No description was given.",
   "code": [
    ["-", "days = [\"mon\", \"tue\", \"wed\"]"],
    ["+", "days = %w[mon tue wed]"]
   ],
   "head": "It's a list of words.",
   "told": [
    "<code>%w</code> splits at the spaces and adds the quotes for you. We ran it, and both lists are equal."
   ],
   "src": [
    "Ruby docs: Percent literals",
    "https://docs.ruby-lang.org/en/3.4/syntax/literals_rdoc.html"
   ],
   "short": "%w makes a list of words"
  },
  {
   "id": "ruby/ask-if-the-age-is-a-range",
   "kind": "fine",
   "when": "A cinema",
   "title": "Ask if the age is a range",
   "why": "No description was given.",
   "code": [
    [" ", "price = case age"],
    ["-", "        when 0, 1, 2, 3, 4, 5 then 0"],
    ["+", "        when 0..5 then 0"],
    [" ", "        when 6..17 then 8"],
    [" ", "        else 12"],
    [" ", "        end"]
   ],
   "head": "case knows ranges.",
   "told": [
    "It doesn't ask if they're equal, it asks if the age belongs in there. It works with classes and patterns as well.",
    "We ran it for 3, 6, 17 and 18."
   ],
   "src": [
    "Ruby docs: case",
    "https://docs.ruby-lang.org/en/3.4/syntax/control_expressions_rdoc.html"
   ],
   "short": "case works with ranges"
  },
  {
   "id": "ruby/shorten-the-block",
   "kind": "fine",
   "when": "A shouting app",
   "title": "Shorten the block",
   "why": "No description was given.",
   "code": [
    ["-", "loud = words.map { |w| w.upcase }"],
    ["+", "loud = words.map(&:upcase)"]
   ],
   "head": "Exactly the same.",
   "told": [
    "It turns the name of a method into a block that calls it. We ran both."
   ],
   "src": [
    "Ruby docs: Symbol#to_proc",
    "https://docs.ruby-lang.org/en/3.4/Symbol.html#method-i-to_proc"
   ],
   "short": "&amp;:upcase calls upcase"
  }
 ]
});
