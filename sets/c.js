add({
 "id": "c",
 "name": "C",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them, except where the answer says it comes from the documentation.",
 "rounds": [
  {
   "id": "c/congratulate-people-who-score-ten",
   "kind": "bad",
   "when": "A quiz",
   "title": "Congratulate people who score ten",
   "why": "No description was given.",
   "code": [
    ["+", "if (score = 10) {", "x"],
    [" ", "    puts(\"Perfect!\");"],
    [" ", "}"]
   ],
   "head": "Everybody is perfect.",
   "told": [
    "One <code>=</code> puts 10 into score, and 10 counts as true. The real score is gone as well.",
    "We ran it with a score of 3. Use <code>==</code>, and switch on <code>-Wall</code>, which warns about it."
   ],
   "src": [
    "cppreference: Assignment",
    "https://en.cppreference.com/w/c/language/operator_assignment"
   ],
   "short": "One equals sign too few"
  },
  {
   "id": "c/save-the-player-s-name",
   "kind": "bad",
   "when": "A game",
   "title": "Save the player's name",
   "why": "Eight characters should do.",
   "code": [
    [" ", "char name[8];"],
    ["+", "strcpy(name, input);", "x"],
    [" ", "printf(\"Hello %s\\n\", name);"]
   ],
   "head": "Alexander doesn't fit.",
   "told": [
    "strcpy copies until the text ends, and doesn't ask how much room there is. The rest is written over whatever comes next in memory.",
    "We ran it with \"Alexander\" under a memory checker: buffer overflow. Use <code>snprintf(name, sizeof name, \"%s\", input)</code>."
   ],
   "src": [
    "cppreference: strcpy",
    "https://en.cppreference.com/w/c/string/byte/strcpy"
   ],
   "short": "Wrote past the name"
  },
  {
   "id": "c/build-the-label-in-a-function",
   "kind": "bad",
   "when": "A label printer",
   "title": "Build the label in a function",
   "why": "No description was given.",
   "code": [
    [" ", "char *label(int id) {"],
    [" ", "    char text[32];"],
    [" ", "    snprintf(text, sizeof text, \"Box %d\", id);"],
    ["+", "    return text;", "x"],
    [" ", "}"]
   ],
   "head": "The label is gone before you can read it.",
   "told": [
    "text only exists while the function runs. After that, the memory belongs to somebody else.",
    "We ran it and got nothing back. Let the caller bring the buffer."
   ],
   "src": [
    "cppreference: Storage duration",
    "https://en.cppreference.com/w/c/language/storage_duration"
   ],
   "short": "Returned a ghost"
  },
  {
   "id": "c/average-of-all-measurements",
   "kind": "bad",
   "when": "A weather station",
   "title": "Average of all measurements",
   "why": "sizeof works out how many there are.",
   "code": [
    [" ", "double average(double values[]) {"],
    ["+", "    int n = sizeof(values) / sizeof(values[0]);", "x"],
    [" ", "    double sum = 0;"],
    [" ", "    for (int i = 0; i < n; i++) sum += values[i];"],
    [" ", "    return sum / n;"],
    [" ", "}"]
   ],
   "head": "It only looks at the first one.",
   "told": [
    "Inside a function, the array is just an address. That's 8 bytes, a double is 8 bytes, so n is 1.",
    "We ran it with five values. Pass the length along."
   ],
   "src": [
    "C FAQ: Why doesn't sizeof work on an array parameter?",
    "https://c-faq.com/aryptr/aryparmsize.html"
   ],
   "short": "Measured the address"
  },
  {
   "id": "c/make-a-copy-of-the-note",
   "kind": "bad",
   "when": "A notes app",
   "title": "Make a copy of the note",
   "why": "No description was given.",
   "code": [
    ["+", "char *copy = malloc(strlen(note));", "x"],
    [" ", "strcpy(copy, note);"]
   ],
   "head": "One byte too few.",
   "told": [
    "Every text in C ends with a zero, and strlen doesn't count it. strcpy writes it anyway, just past the end.",
    "We ran it under a memory checker: \"heap-buffer-overflow\", one byte. Use <code>strlen(note) + 1</code>."
   ],
   "src": [
    "cppreference: strlen",
    "https://en.cppreference.com/w/c/string/byte/strlen"
   ],
   "short": "Forgot the last zero"
  },
  {
   "id": "c/print-the-list-backwards",
   "kind": "bad",
   "when": "A countdown",
   "title": "Print the list backwards",
   "why": "The index can't be negative, so make it unsigned.",
   "code": [
    ["+", "for (unsigned i = n - 1; i >= 0; i--) {", "x"],
    [" ", "    puts(items[i]);"],
    [" ", "}"]
   ],
   "head": "It never stops at zero.",
   "told": [
    "An unsigned number is always 0 or more. After 0 comes 4294967295, and the loop carries on into someone else's memory.",
    "We ran it with three items and it crashed. A plain <code>int</code> works here."
   ],
   "src": [
    "cppreference: Arithmetic, overflows",
    "https://en.cppreference.com/w/c/language/operator_arithmetic"
   ],
   "short": "Never below zero"
  },
  {
   "id": "c/write-the-message-to-the-log",
   "kind": "bad",
   "when": "A chat server",
   "title": "Write the message to the log",
   "why": "No description was given.",
   "code": [
    ["+", "printf(message);", "x"]
   ],
   "head": "Somebody will send you \"%x %x %x\".",
   "told": [
    "The first thing you give printf is a pattern, not a text. With <code>%x</code> it prints parts of your memory, and with <code>%n</code> it can even write.",
    "We ran it and out came memory. Use <code>printf(\"%s\", message)</code>."
   ],
   "src": [
    "OWASP: Format string attack",
    "https://owasp.org/www-community/attacks/Format_string_attack"
   ],
   "short": "Let strangers write the pattern"
  },
  {
   "id": "c/free-the-whole-list",
   "kind": "bad",
   "when": "A browser history",
   "title": "Free the whole list",
   "why": "No description was given.",
   "code": [
    ["+", "for (struct page *p = first; p; p = p->next) {", "x"],
    [" ", "    free(p);"],
    [" ", "}"]
   ],
   "head": "It reads a page it just threw away.",
   "told": [
    "After <code>free(p)</code>, the loop looks into p to find the next one. Often that still works, which is the nasty part.",
    "We ran it under a memory checker: \"heap-use-after-free\". Remember next before you free."
   ],
   "src": [
    "C FAQ: Using memory after freeing it",
    "https://c-faq.com/malloc/useafterfree.html"
   ],
   "short": "Read it after freeing it"
  },
  {
   "id": "c/read-the-file-one-character-at-a-time",
   "kind": "bad",
   "when": "A file copier",
   "title": "Read the file, one character at a time",
   "why": "Until the end of the file.",
   "code": [
    ["+", "char c;", "x"],
    [" ", "while ((c = fgetc(in)) != EOF) {"],
    [" ", "    fputc(c, out);"],
    [" ", "}"]
   ],
   "head": "Half your photos are missing.",
   "told": [
    "fgetc gives an int, so that EOF is different from every byte. In a char, the byte 255 looks like EOF, and photos are full of those.",
    "We ran it with a file of 100 bytes and it stopped at 40, where the 255 was. Use <code>int c</code>."
   ],
   "src": [
    "C FAQ: getchar and EOF",
    "https://c-faq.com/stdio/getcharc.html"
   ],
   "short": "A byte looked like the end"
  },
  {
   "id": "c/check-the-password",
   "kind": "bad",
   "when": "A login",
   "title": "Check the password",
   "why": "No description was given.",
   "code": [
    ["+", "if (strcmp(input, password)) {", "x"],
    [" ", "    login(user);"],
    [" ", "}"]
   ],
   "head": "Every password works, except the right one.",
   "told": [
    "strcmp gives 0 when both are the same, and 0 is false.",
    "We ran it. Write <code>strcmp(input, password) == 0</code>."
   ],
   "src": [
    "cppreference: strcmp",
    "https://en.cppreference.com/w/c/string/byte/strcmp"
   ],
   "short": "Equal means zero"
  },
  {
   "id": "c/add-a-little-helper-for-the-shipping",
   "kind": "bad",
   "when": "A shop",
   "title": "Add a little helper for the shipping",
   "why": "No description was given.",
   "code": [
    ["+", "#define WITH_SHIPPING(price) price + 5", "x"],
    [" ", ""],
    [" ", "int total = WITH_SHIPPING(20) * 2;"]
   ],
   "head": "Two parcels for the price of one.",
   "told": [
    "A macro is only copy and paste. This becomes 20 + 5 * 2, which is 30 and not 50.",
    "We ran it. Put brackets around everything, or write a normal function."
   ],
   "src": [
    "GCC manual: Operator precedence problems",
    "https://gcc.gnu.org/onlinedocs/cpp/Operator-Precedence-Problems.html"
   ],
   "short": "Copy and paste maths"
  },
  {
   "id": "c/copy-the-name-safely-this-time",
   "kind": "bad",
   "when": "A leaderboard",
   "title": "Copy the name safely this time",
   "why": "strncpy can't write too much.",
   "code": [
    [" ", "char name[8];"],
    ["+", "strncpy(name, input, sizeof name);", "x"],
    [" ", "printf(\"%s\\n\", name);"]
   ],
   "head": "Exactly eight letters, and no end.",
   "told": [
    "If the text fills the space, strncpy leaves out the zero at the end. printf then reads on until it happens to find one.",
    "We ran it with \"Benjamin\" under a memory checker, which stopped it. Use <code>snprintf</code>."
   ],
   "src": [
    "cppreference: strncpy",
    "https://en.cppreference.com/w/c/string/byte/strncpy"
   ],
   "short": "A name without an end"
  },
  {
   "id": "c/remove-the-check-before-free",
   "kind": "fine",
   "when": "A music player",
   "title": "Remove the check before free",
   "why": "No description was given.",
   "code": [
    ["-", "if (song != NULL)"],
    ["-", "    free(song);"],
    ["+", "free(song);"]
   ],
   "head": "free doesn't mind.",
   "told": [
    "<code>free(NULL)</code> does nothing, and the C standard promises that. We ran it."
   ],
   "src": [
    "cppreference: free",
    "https://en.cppreference.com/w/c/memory/free"
   ],
   "short": "Freeing NULL is fine"
  },
  {
   "id": "c/read-the-third-value",
   "kind": "fine",
   "when": "A student's homework",
   "title": "Read the third value",
   "why": "Look what I learned.",
   "code": [
    ["-", "int x = values[2];"],
    ["+", "int x = 2[values];"]
   ],
   "head": "Yes, really.",
   "told": [
    "<code>values[2]</code> means \"values plus 2\", and plus works both ways. We ran it, and it's the same value.",
    "Correct isn't the same as nice, though. We'd understand if you rejected it."
   ],
   "src": [
    "C FAQ: 5[\"abcdef\"]",
    "https://c-faq.com/aryptr/joke.html"
   ],
   "short": "2[values] is legal"
  },
  {
   "id": "c/count-tickets-inside-the-function",
   "kind": "fine",
   "when": "A ticket machine",
   "title": "Count tickets inside the function",
   "why": "No description was given.",
   "code": [
    [" ", "int next_ticket(void) {"],
    ["+", "    static int number = 0;"],
    ["+", "    return ++number;"],
    [" ", "}"]
   ],
   "head": "It doesn't start at zero again.",
   "told": [
    "<code>static</code> keeps the variable alive between calls, and sets it to 0 only once. We ran it: 1, 2, 3.",
    "With several threads you'd need more than this."
   ],
   "src": [
    "cppreference: Storage duration",
    "https://en.cppreference.com/w/c/language/storage_duration"
   ],
   "short": "static remembers"
  },
  {
   "id": "c/use-an-array-for-the-text",
   "kind": "fine",
   "when": "A greeting",
   "title": "Use an array for the text",
   "why": "No description was given.",
   "code": [
    ["-", "char *word = \"jello\";"],
    ["+", "char word[] = \"jello\";"],
    [" ", "word[0] = 'h';"]
   ],
   "head": "This is the version that works.",
   "told": [
    "The old line points at the original text in the program, which can't be changed. The new one makes a copy of its own.",
    "We ran both. The old one crashed."
   ],
   "src": [
    "C FAQ: char a[] and char *p",
    "https://c-faq.com/decl/strlitinit.html"
   ],
   "short": "An array you may change"
  },
  {
   "id": "c/wrap-the-macro-in-a-loop-that-runs-once",
   "kind": "fine",
   "when": "A robot",
   "title": "Wrap the macro in a loop that runs once",
   "why": "No description was given.",
   "code": [
    ["-", "#define STOP() motor_off(); lights_off()"],
    ["+", "#define STOP() do { motor_off(); lights_off(); } while (0)"],
    [" ", ""],
    [" ", "if (wall) STOP();"]
   ],
   "head": "Ugly on purpose.",
   "told": [
    "The old one always switched the lights off, wall or no wall. Now both steps stay together, and the semicolon after it still fits.",
    "We ran both without a wall."
   ],
   "src": [
    "C FAQ: Multi-statement macros",
    "https://c-faq.com/cpp/multistmt.html"
   ],
   "short": "A loop that holds it together"
  },
  {
   "id": "c/measure-something-we-don-t-have-yet",
   "kind": "fine",
   "when": "An address book",
   "title": "Measure something we don't have yet",
   "why": "No description was given.",
   "code": [
    ["-", "struct person *p = malloc(sizeof(struct person));"],
    ["+", "struct person *p = malloc(sizeof *p);"]
   ],
   "head": "It never looks inside p.",
   "told": [
    "sizeof only needs the type, and works that out while compiling. We ran it: the same size.",
    "If the type ever changes, this line is still right."
   ],
   "src": [
    "cppreference: sizeof",
    "https://en.cppreference.com/w/c/language/sizeof"
   ],
   "short": "sizeof doesn't look"
  },
  {
   "id": "c/only-set-the-first-one-to-zero",
   "kind": "fine",
   "when": "A scoreboard",
   "title": "Only set the first one to zero",
   "why": "No description was given.",
   "code": [
    ["-", "int scores[100];"],
    ["-", "for (int i = 0; i < 100; i++) scores[i] = 0;"],
    ["+", "int scores[100] = {0};"]
   ],
   "head": "The rest are zero as well.",
   "told": [
    "Give at least one value, and C fills the others with zeros. We ran it and added them all up.",
    "Don't try the same with <code>{1}</code>."
   ],
   "src": [
    "cppreference: Array initialization",
    "https://en.cppreference.com/w/c/language/array_initialization"
   ],
   "short": "The rest becomes zero"
  },
  {
   "id": "c/copy-a-text-in-one-line",
   "kind": "fine",
   "when": "A very old book",
   "title": "Copy a text in one line",
   "why": "The semicolon at the end is not a mistake.",
   "code": [
    ["+", "void copy(char *to, const char *from) {"],
    ["+", "    while (*to++ = *from++)"],
    ["+", "        ;"],
    ["+", "}"]
   ],
   "head": "Straight from the classic C book.",
   "told": [
    "It copies one character, moves on, and stops after copying the zero at the end. All the work is in the condition.",
    "We ran it. The compiler suggests extra brackets, and you still need enough room."
   ],
   "src": [
    "cppreference: strcpy",
    "https://en.cppreference.com/w/c/string/byte/strcpy"
   ],
   "short": "All the work in the condition"
  }
 ]
});
