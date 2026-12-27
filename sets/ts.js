add({
 "id": "ts",
 "name": "TypeScript",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them, except where the answer says it comes from the documentation.",
 "rounds": [
  {
   "id": "ts/give-the-server-s-answer-a-type",
   "kind": "bad",
   "when": "A profile page",
   "title": "Give the server's answer a type",
   "why": "Now the editor knows what's in it.",
   "code": [
    [" ", "const answer = await fetch(\"/api/user\");"],
    ["+", "const user = (await answer.json()) as User;", "x"],
    [" ", "show(user.name.toUpperCase());"]
   ],
   "head": "The type is a promise nobody checks.",
   "told": [
    "<code>as User</code> makes the compiler quiet. It does nothing when the page runs. If the server sends an error instead, there is no name.",
    "We ran it with <code>{\"error\": \"not found\"}</code> and it crashed. Check the data, or use a library that does."
   ],
   "src": [
    "TypeScript handbook: Type assertions",
    "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-assertions"
   ],
   "short": "Trusted the server's word"
  },
  {
   "id": "ts/only-show-the-page-to-people-with-a-role",
   "kind": "bad",
   "when": "A company wiki",
   "title": "Only show the page to people with a role",
   "why": "No description was given.",
   "code": [
    [" ", "enum Role { Reader, Writer, Admin }"],
    [" ", ""],
    [" ", "function canOpen(user: { role?: Role }) {"],
    ["+", "    return user.role ? true : false;", "x"],
    [" ", "}"]
   ],
   "head": "Readers are locked out.",
   "told": [
    "The first name in an enum is number 0, and 0 counts as false. So a Reader looks like someone with no role.",
    "We ran it. Compare with <code>undefined</code>, or give the enum text values."
   ],
   "src": [
    "TypeScript handbook: Numeric enums",
    "https://www.typescriptlang.org/docs/handbook/enums.html#numeric-enums"
   ],
   "short": "Reader is zero"
  },
  {
   "id": "ts/fix-the-compiler-error",
   "kind": "bad",
   "when": "A phone book",
   "title": "Fix the compiler error",
   "why": "It said \"Object is possibly undefined\".",
   "code": [
    [" ", "function numberOf(name: string) {"],
    ["-", "    return people.find(p => p.name === name).phone;"],
    ["+", "    return people.find(p => p.name === name)!.phone;", "x"],
    [" ", "}"]
   ],
   "head": "The compiler was right.",
   "told": [
    "The <code>!</code> means \"trust me, it's there\". Search for someone who isn't, and it crashes.",
    "We ran it. Use <code>?.</code> and decide what to show when nobody is found."
   ],
   "src": [
    "TypeScript handbook: Non-null assertion",
    "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#non-null-assertion-operator-postfix-"
   ],
   "short": "Told the compiler to hush"
  },
  {
   "id": "ts/read-the-port-from-the-settings-file",
   "kind": "bad",
   "when": "A server",
   "title": "Read the port from the settings file",
   "why": "Everything is typed, so typos get caught.",
   "code": [
    [" ", "const settings = JSON.parse(text);"],
    ["+", "server.listen(settings.prot);", "x"]
   ],
   "head": "This typo didn't get caught.",
   "told": [
    "<code>JSON.parse</code> gives back <code>any</code>, and with <code>any</code> you may write whatever you like. The compiler said nothing.",
    "We ran it and got undefined. Give it a type and check it, or start with <code>unknown</code>."
   ],
   "src": [
    "TypeScript handbook: any",
    "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#any"
   ],
   "short": "any let the typo through"
  },
  {
   "id": "ts/start-at-half-volume-if-nothing-is-set",
   "kind": "bad",
   "when": "A music player",
   "title": "Start at half volume if nothing is set",
   "why": "No description was given.",
   "code": [
    [" ", "function start(settings: { volume?: number }) {"],
    ["+", "    const volume = settings.volume || 50;", "x"],
    [" ", "    player.setVolume(volume);"],
    [" ", "}"]
   ],
   "head": "You can't mute it.",
   "told": [
    "0 is a perfectly good volume, but <code>||</code> treats it like nothing and picks 50.",
    "We ran it with 0. Use <code>??</code>, which only steps in for null and undefined."
   ],
   "src": [
    "TypeScript 3.7: Nullish coalescing",
    "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html#nullish-coalescing"
   ],
   "short": "Zero became fifty"
  },
  {
   "id": "ts/show-the-first-message-in-capitals",
   "kind": "bad",
   "when": "A chat app",
   "title": "Show the first message in capitals",
   "why": "messages is string[], so messages[0] is a string.",
   "code": [
    [" ", "function preview(messages: string[]) {"],
    ["+", "    return messages[0].toUpperCase();", "x"],
    [" ", "}"]
   ],
   "head": "Not in an empty chat.",
   "told": [
    "TypeScript says every place in a string[] holds a string, even places that don't exist. Strict mode doesn't catch it.",
    "We ran it with an empty list and it crashed. There's a setting for this: <code>noUncheckedIndexedAccess</code>."
   ],
   "src": [
    "TypeScript: noUncheckedIndexedAccess",
    "https://www.typescriptlang.org/tsconfig/#noUncheckedIndexedAccess"
   ],
   "short": "Empty chats crashed"
  },
  {
   "id": "ts/send-the-session-to-the-browser",
   "kind": "bad",
   "when": "A login page",
   "title": "Send the session to the browser",
   "why": "The token is private, so it stays on the server.",
   "code": [
    [" ", "class Session {"],
    [" ", "    constructor(public name: string, private token: string) {}"],
    [" ", "}"],
    [" ", ""],
    ["+", "response.send(JSON.stringify(session));", "x"]
   ],
   "head": "The token goes out with the rest.",
   "told": [
    "<code>private</code> is only for the compiler. When the program runs, it's a normal field like any other.",
    "We ran it and the token was in the text. A name with <code>#</code> in front is really private."
   ],
   "src": [
    "TypeScript handbook: Caveats of private",
    "https://www.typescriptlang.org/docs/handbook/2/classes.html#caveats"
   ],
   "short": "Private wasn't private"
  },
  {
   "id": "ts/make-sure-nobody-changes-the-default-tags",
   "kind": "bad",
   "when": "A blog",
   "title": "Make sure nobody changes the default tags",
   "why": "readonly does exactly that.",
   "code": [
    ["+", "const defaults: { readonly tags: string[] } = { tags: [\"news\"] };", "x"],
    [" ", ""],
    [" ", "function newPost() {"],
    [" ", "    const tags = defaults.tags;"],
    [" ", "    tags.push(\"draft\");"],
    [" ", "    return { tags };"],
    [" ", "}"]
   ],
   "head": "Every post adds another \"draft\" to the defaults.",
   "told": [
    "<code>readonly</code> only stops you from putting in a different list. What's in the list can still change.",
    "We ran it three times and the defaults had three drafts. Write <code>readonly string[]</code>, and the push won't compile."
   ],
   "src": [
    "TypeScript handbook: readonly properties",
    "https://www.typescriptlang.org/docs/handbook/2/objects.html#readonly-properties"
   ],
   "short": "Only the outside was locked"
  },
  {
   "id": "ts/write-our-own-check-for-cats",
   "kind": "bad",
   "when": "A pet shop",
   "title": "Write our own check for cats",
   "why": "No description was given.",
   "code": [
    [" ", "type Cat = { name: string; meow(): string };"],
    [" ", "type Dog = { name: string; bark(): string };"],
    [" ", ""],
    [" ", "function isCat(pet: Cat | Dog): pet is Cat {"],
    ["+", "    return \"name\" in pet;", "x"],
    [" ", "}"]
   ],
   "head": "Dogs are cats now.",
   "told": [
    "Both have a name. TypeScript believes whatever a function like this says, and doesn't check if it's true.",
    "We ran it with a dog: \"pet.meow is not a function\". Look for <code>\"meow\" in pet</code>."
   ],
   "src": [
    "TypeScript handbook: Type predicates",
    "https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates"
   ],
   "short": "Took a dog for a cat"
  },
  {
   "id": "ts/only-update-what-was-changed",
   "kind": "bad",
   "when": "A settings page",
   "title": "Only update what was changed",
   "why": "Partial means every field is optional.",
   "code": [
    [" ", "function update(user: User, changes: Partial<User>): User {"],
    ["+", "    return { ...user, ...changes };", "x"],
    [" ", "}"],
    [" ", ""],
    [" ", "update(user, { name: form.name, email: form.email });"]
   ],
   "head": "Leave the email empty, and it's deleted.",
   "told": [
    "A field that's there but undefined still overwrites. The compiler thinks the result has an email.",
    "We ran it and the email was gone. Leave empty fields out first, or turn on <code>exactOptionalPropertyTypes</code>."
   ],
   "src": [
    "TypeScript: exactOptionalPropertyTypes",
    "https://www.typescriptlang.org/tsconfig/#exactOptionalPropertyTypes"
   ],
   "short": "undefined overwrote the email"
  },
  {
   "id": "ts/keep-only-the-active-members",
   "kind": "bad",
   "when": "A members area",
   "title": "Keep only the active members",
   "why": "isActive asks the server.",
   "code": [
    [" ", "const active = await Promise.all("],
    ["+", "    members.filter(async m => await isActive(m))", "x"],
    [" ", ");"]
   ],
   "head": "Everybody stays.",
   "told": [
    "An async function always gives back a promise, and a promise counts as true. filter doesn't wait for the answer inside.",
    "We ran it with nobody active and all of them came back. Ask first with <code>Promise.all</code>, then filter."
   ],
   "src": [
    "MDN: Array.prototype.filter()",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter"
   ],
   "short": "A promise is always true"
  },
  {
   "id": "ts/use-proper-types-for-the-ids",
   "kind": "bad",
   "when": "A shop",
   "title": "Use proper types for the ids",
   "why": "Now you can't mix them up.",
   "code": [
    [" ", "type UserId = string;"],
    [" ", "type OrderId = string;"],
    [" ", ""],
    [" ", "function refund(order: OrderId, user: UserId) { /* ... */ }"],
    [" ", ""],
    ["+", "refund(user.id, order.id);", "x"]
   ],
   "head": "You can still mix them up.",
   "told": [
    "Those are two nicknames for string, not two types. The order and the user are swapped here, and the compiler is happy.",
    "We compiled it, and no complaint. Pass an object with names instead, or look up \"branded types\"."
   ],
   "src": [
    "TypeScript handbook: Type aliases",
    "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-aliases"
   ],
   "short": "Swapped the ids"
  },
  {
   "id": "ts/import-the-type-only",
   "kind": "fine",
   "when": "A web app",
   "title": "Import the type only",
   "why": "No description was given.",
   "code": [
    ["-", "import { User } from \"./database\";"],
    ["+", "import type { User } from \"./database\";"]
   ],
   "head": "It vanishes, and that's the idea.",
   "told": [
    "Types don't exist when the program runs, so this line is dropped. The browser no longer loads the database code for nothing.",
    "We compiled it and looked: the line was gone."
   ],
   "src": [
    "TypeScript 3.8: Type-only imports",
    "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-8.html#type-only-imports-and-export"
   ],
   "short": "import type is removed"
  },
  {
   "id": "ts/replace-the-type-with-satisfies",
   "kind": "fine",
   "when": "A theme",
   "title": "Replace the type with satisfies",
   "why": "No description was given.",
   "code": [
    ["-", "const colors: Record<string, string> = {"],
    ["+", "const colors = {"],
    [" ", "    main: \"#2340c4\","],
    [" ", "    paper: \"#ffffff\","],
    ["-", "};"],
    ["+", "} satisfies Record<string, string>;"]
   ],
   "head": "Same check, and it remembers more.",
   "told": [
    "The values are still checked. But now TypeScript also knows which names exist, so <code>colors.mian</code> is an error.",
    "We compiled both. The old version let the typo through."
   ],
   "src": [
    "TypeScript 4.9: satisfies",
    "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html#the-satisfies-operator"
   ],
   "short": "satisfies checks and remembers"
  },
  {
   "id": "ts/check-the-error-before-using-it",
   "kind": "fine",
   "when": "An upload form",
   "title": "Check the error before using it",
   "why": "No description was given.",
   "code": [
    [" ", "try {"],
    [" ", "    await upload(file);"],
    [" ", "} catch (e) {"],
    ["-", "    show(e.message);"],
    ["+", "    show(e instanceof Error ? e.message : \"Something went wrong\");"],
    [" ", "}"]
   ],
   "head": "You can throw anything in JavaScript.",
   "told": [
    "Someone may throw plain text or even undefined, and then <code>e.message</code> is no use. We ran it with <code>throw \"no\"</code>.",
    "In strict mode the old line doesn't even compile."
   ],
   "src": [
    "TypeScript 4.4: unknown in catch",
    "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-4.html#defaulting-to-the-unknown-type-in-catch-variables---useunknownincatchvariables"
   ],
   "short": "Not every error is an Error"
  },
  {
   "id": "ts/write-the-sizes-down-once",
   "kind": "fine",
   "when": "A clothes shop",
   "title": "Write the sizes down once",
   "why": "No description was given.",
   "code": [
    ["-", "type Size = \"S\" | \"M\" | \"L\";"],
    ["-", "const sizes: Size[] = [\"S\", \"M\", \"L\"];"],
    ["+", "const sizes = [\"S\", \"M\", \"L\"] as const;"],
    ["+", "type Size = (typeof sizes)[number];"]
   ],
   "head": "Cryptic, but correct.",
   "told": [
    "<code>as const</code> keeps the exact words. The second line means \"any one of the things in that list\".",
    "We compiled it: \"M\" is accepted, \"XL\" isn't. Add a size and the type follows."
   ],
   "src": [
    "TypeScript 3.4: const assertions",
    "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-4.html#const-assertions"
   ],
   "short": "The list makes the type"
  },
  {
   "id": "ts/remove-the-special-filter-function",
   "kind": "fine",
   "when": "An address book",
   "title": "Remove the special filter function",
   "why": "It should know by itself.",
   "code": [
    [" ", "const found: (Person | undefined)[] = names.map(find);"],
    ["-", "const people = found.filter((p): p is Person => p !== undefined);"],
    ["+", "const people = found.filter(p => p !== undefined);"]
   ],
   "head": "Since version 5.5, it does.",
   "told": [
    "TypeScript now works out for itself that undefined is gone after this. Before, you had to spell it out.",
    "We compiled it with the current version, and <code>people</code> is Person[]."
   ],
   "src": [
    "TypeScript 5.5: Inferred type predicates",
    "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-5.html#inferred-type-predicates"
   ],
   "short": "filter understands undefined"
  },
  {
   "id": "ts/put-a-shape-into-a-variable-that-takes-nothing",
   "kind": "fine",
   "when": "A drawing app",
   "title": "Put a shape into a variable that takes nothing",
   "why": "So we don't forget a shape.",
   "code": [
    [" ", "switch (shape.kind) {"],
    [" ", "    case \"circle\": return area(shape.radius);"],
    [" ", "    case \"square\": return shape.side ** 2;"],
    ["+", "    default:"],
    ["+", "        const forgotten: never = shape;"],
    ["+", "        throw new Error(\"Unknown shape: \" + forgotten);"],
    [" ", "}"]
   ],
   "head": "The compiler does your remembering.",
   "told": [
    "<code>never</code> accepts nothing. Add a triangle and forget it here, and this line stops compiling.",
    "We tried exactly that, and it did."
   ],
   "src": [
    "TypeScript handbook: Exhaustiveness checking",
    "https://www.typescriptlang.org/docs/handbook/2/narrowing.html#exhaustiveness-checking"
   ],
   "short": "never catches a forgotten case"
  },
  {
   "id": "ts/fall-back-to-guest",
   "kind": "fine",
   "when": "A greeting",
   "title": "Fall back to Guest",
   "why": "No description was given.",
   "code": [
    ["-", "const name = user && user.profile && user.profile.name"],
    ["-", "    ? user.profile.name : \"Guest\";"],
    ["+", "const name = user?.profile?.name ?? \"Guest\";"]
   ],
   "head": "Shorter, and nearly the same.",
   "told": [
    "It stops at the first thing that's missing. We ran it with no user, no profile and no name.",
    "One difference: an empty name now stays empty. Before, it became Guest."
   ],
   "src": [
    "TypeScript 3.7: Optional chaining",
    "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html#optional-chaining"
   ],
   "short": "?. and ?? do the job"
  },
  {
   "id": "ts/pass-the-whole-user-where-only-an-email-is-wante",
   "kind": "fine",
   "when": "A newsletter",
   "title": "Pass the whole user where only an email is wanted",
   "why": "No description was given.",
   "code": [
    [" ", "function send(to: { email: string }) { /* ... */ }"],
    [" ", ""],
    [" ", "const user = { id: 7, name: \"Ada\", email: \"ada@example.com\" };"],
    ["+", "send(user);"]
   ],
   "head": "It has an email, so it fits.",
   "told": [
    "TypeScript looks at the shape, not at the name of the type. Extra fields are no problem.",
    "We compiled it. Write the object right into the call, though, and it does complain about the extras."
   ],
   "src": [
    "TypeScript handbook: Structural typing",
    "https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html#structural-type-system"
   ],
   "short": "The shape is what counts"
  }
 ]
});
