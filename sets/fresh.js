add({
 "id": "fresh",
 "name": "Fresh security holes",
 "updated": "27 December 2026",
 "intro": "Real code from real projects, a little shortened. Every hole here was made public recently, and every one has a fix. If you use one of these, update it.",
 "rounds": [
  {
   "id": "fresh/look-up-the-key-from-the-sign-in-email",
   "kind": "bad",
   "when": "Fider, a feedback site. SQL",
   "title": "Look up the key from the sign-in email",
   "why": "One server can host many companies, each with its own users.",
   "code": [
    [" ", "SELECT id, email, name, user_id"],
    [" ", "FROM email_verifications"],
    ["+", "WHERE key = $1 AND kind = $2", "x"],
    [" ", "LIMIT 1"]
   ],
   "head": "A key from one company opened the door at another.",
   "told": [
    "Nothing here asks which company the key belongs to. Get a sign-in mail at your own company, use its key at another, and you're in as whoever has the same email address there.",
    "The other queries in that file did check it. The fix adds <code>tenant_id = $3</code>.",
    "CVE-2026-65840. Made public on 3 December 2026. Fixed in 0.36.0."
   ],
   "src": [
    "GitHub advisory for Fider",
    "https://github.com/advisories/GHSA-vxjw-gv4f-vq58"
   ],
   "short": "Fider: forgot to ask which company"
  },
  {
   "id": "fresh/only-accept-clean-session-ids",
   "kind": "bad",
   "when": "Spiral, a PHP framework. PHP",
   "title": "Only accept clean session ids",
   "why": "The id comes from a cookie, and it's used as a file name.",
   "code": [
    [" ", "private function validID(string $id): bool"],
    [" ", "{"],
    ["+", "    return preg_match('/^[-,a-zA-Z0-9]{1,128}$/', $id) !== false;", "x"],
    [" ", "}"]
   ],
   "head": "It accepted everything.",
   "told": [
    "preg_match gives 1 for a match and 0 for none. It's only false when the pattern itself is broken. So \"../../some/path\" was a fine session id, and the server wrote a file there.",
    "We ran that line with it, and it said true. The fix: <code>=== 1</code>.",
    "CVE-2026-77402. Made public on 11 December 2026. Fixed in 3.17.1 and 3.13.1."
   ],
   "src": [
    "GitHub advisory for Spiral",
    "https://github.com/advisories/GHSA-c84m-p8px-4wpx"
   ],
   "short": "Spiral: 0 is not false"
  },
  {
   "id": "fresh/check-the-signature-if-nobody-gave-us-a-checker",
   "kind": "bad",
   "when": "network-ai, a tool for AI agents. TypeScript",
   "title": "Check the signature if nobody gave us a checker",
   "why": "Good enough as a default.",
   "code": [
    [" ", "async verifyDelegation(delegation) {"],
    [" ", "    if (this.verifySignature) {"],
    [" ", "        return this.verifySignature(delegation);"],
    [" ", "    }"],
    ["+", "    return delegation.signature.length > 0;", "x"],
    [" ", "}"]
   ],
   "head": "Any letter was a valid signature.",
   "told": [
    "It only asks whether something is there. A stranger could write \"x\" and get permission to run commands.",
    "The real code had a comment next to it, saying to replace this in production. If you can't check something, the safe answer is no.",
    "No CVE number. Made public on 15 December 2026. Fixed in 5.13.4."
   ],
   "src": [
    "GitHub advisory for network-ai",
    "https://github.com/advisories/GHSA-3jf7-33vc-hgf4"
   ],
   "short": "network-ai: \"x\" was a signature"
  },
  {
   "id": "fresh/log-in-with-the-token-from-the-cookie",
   "kind": "bad",
   "when": "Xen Orchestra, runs virtual machines. JavaScript",
   "title": "Log in with the token from the cookie",
   "why": "No token, no login.",
   "code": [
    [" ", "async function loginWithToken({ token: tokenId }) {"],
    ["+", "    if (!tokenId) return;", "x"],
    [" ", "    const token = await tokens.first(tokenId);"],
    [" ", "    if (token.expiration > Date.now())"],
    [" ", "        return { userId: token.user_id };"],
    [" ", "}"]
   ],
   "head": "An empty object was a master key.",
   "told": [
    "A cookie can carry JSON here, so the token could be <code>{}</code>. That's not nothing, so it got past the check. And a search for {} means \"any token\", so the first one in the database came back.",
    "The fix insists on a text that isn't empty.",
    "CVE-2026-133469. Made public on 23 November 2026. Fixed in the November update."
   ],
   "src": [
    "GitHub advisory for Xen Orchestra",
    "https://github.com/advisories/GHSA-2r3w-c2vx-fv5g"
   ],
   "short": "Xen Orchestra: {} opened the door"
  },
  {
   "id": "fresh/show-the-changes-between-two-branches",
   "kind": "bad",
   "when": "Gogs, a Git server. Go",
   "title": "Show the changes between two branches",
   "why": "The branch names come from the page address.",
   "code": [
    [" ", "func (r *Repository) DiffBinary(base, head string) ([]byte, error) {"],
    [" ", "    return NewCommand(\"diff\")."],
    ["+", "        AddArgs(\"--full-index\", \"--binary\", base, head).", "x"],
    [" ", "        RunInDir(r.path)"],
    [" ", "}"]
   ],
   "head": "Somebody can name a branch \"--output=/some/file\".",
   "told": [
    "Git takes that as an option, not as a branch, and writes the result into that file on the server.",
    "The fix puts <code>--end-of-options</code> before the names. After that, nothing counts as an option any more.",
    "CVE-2026-82401. Made public on 8 December 2026. Fixed in 0.14.4."
   ],
   "src": [
    "GitHub advisory for Gogs",
    "https://github.com/advisories/GHSA-2grc-qr7q-6m36"
   ],
   "short": "Gogs: a branch that was an option"
  },
  {
   "id": "fresh/check-who-issued-the-login-token",
   "kind": "bad",
   "when": "FrontMCP, connects AI tools. TypeScript",
   "title": "Check who issued the login token",
   "why": "Some of our servers have more than one address.",
   "code": [
    [" ", "const draft = decodeWithoutChecking(token);"],
    [" ", "const { payload } = await jwtVerify(token, keys, {"],
    ["+", "    issuer: [ourIssuer].concat(draft.iss ? [draft.iss] : []),", "x"],
    [" ", "});"]
   ],
   "head": "It asks the token who is allowed to issue it.",
   "told": [
    "The name inside the token is added to the list, and then the token is checked against that list. It always matches.",
    "So a token made for a different service was good enough here. The fix only trusts the names in the settings.",
    "CVE-2026-67532. Made public on 11 December 2026. Fixed in 1.5.4."
   ],
   "src": [
    "GitHub advisory for FrontMCP",
    "https://github.com/advisories/GHSA-hvvp-67p3-j379"
   ],
   "short": "FrontMCP: asked the token itself"
  },
  {
   "id": "fresh/faster-cache-keys",
   "kind": "bad",
   "when": "middleware-if-unless, a web server add-on. JavaScript",
   "title": "Faster cache keys",
   "why": "15 to 20 percent faster than JSON.stringify. The list says which pages need no login.",
   "code": [
    ["+", "function cacheKey(endpoints) {"],
    ["+", "    const first = endpoints[0];"],
    ["+", "    const last = endpoints[endpoints.length - 1];"],
    ["+", "    return endpoints.length + \"|\" + first + \"|\" + last;", "x"],
    ["+", "}"],
    [" ", ""],
    ["-", "const key = JSON.stringify(endpoints);"],
    ["+", "const key = cacheKey(endpoints);"]
   ],
   "head": "Nobody looks at the ones in the middle.",
   "told": [
    "<code>/health, /public, /status</code> and <code>/health, /admin, /status</code> get the same key. Use both in one app, and the second gets the rules of the first. Pages that need a login can end up without one.",
    "We ran it with those two and the keys were equal. The fix went back to the slow version.",
    "CVE-2026-85710. Made public on 11 December 2026. Fixed in 1.6.1."
   ],
   "src": [
    "GitHub advisory for middleware-if-unless",
    "https://github.com/advisories/GHSA-qh3v-q696-68m4"
   ],
   "short": "middleware-if-unless: fast and wrong"
  },
  {
   "id": "fresh/keep-strangers-out-of-the-admin-pages",
   "kind": "bad",
   "when": "Algernon, a web server. Go",
   "title": "Keep strangers out of the admin pages",
   "why": "No description was given.",
   "code": [
    [" ", "for _, prefix := range adminPrefixes {"],
    ["+", "    if strings.HasPrefix(req.URL.Path, prefix) {", "x"],
    [" ", "        if !isAdmin(req) {"],
    [" ", "            return rejected"],
    [" ", "        }"],
    [" ", "    }"],
    [" ", "}"]
   ],
   "head": "/Admin isn't /admin. Unless you're a Mac.",
   "told": [
    "The check cares about capital letters. The file system on Windows, and normally on a Mac, doesn't. So /Admin/secret.lua got past the check and opened the same file.",
    "The fix compares small letters only.",
    "CVE-2026-68548. Made public on 4 December 2026. Fixed in 1.17.10."
   ],
   "src": [
    "GitHub advisory for Algernon",
    "https://github.com/advisories/GHSA-vm84-8c4p-64hx"
   ],
   "short": "Algernon: a capital A was enough"
  },
  {
   "id": "fresh/use-the-new-company-table",
   "kind": "bad",
   "when": "Snipe-IT, keeps track of laptops. PHP",
   "title": "Use the new company table",
   "why": "The old company_id column is gone, so we don't need to look at it.",
   "code": [
    [" ", "$companies = self::getCurrentUserCompanyIds();"],
    ["-", "if (empty($companies) && is_null(auth()->user()->company_id)) {"],
    ["+", "if (empty($companies)) {", "x"],
    [" ", "    return true;"],
    [" ", "}"]
   ],
   "head": "No company meant every company.",
   "told": [
    "Two conditions kept this small. With one of them gone, any user without a company could act on things that belong to all the others.",
    "It brought back a hole that had already been fixed once. Be suspicious when an \"and\" disappears from a permission check.",
    "CVE-2026-130175. Made public on 12 December 2026. Fixed in 8.8.0."
   ],
   "src": [
    "GitHub advisory for Snipe-IT",
    "https://github.com/advisories/GHSA-8hq6-r8cw-gqwh"
   ],
   "short": "Snipe-IT: half a condition gone"
  },
  {
   "id": "fresh/don-t-let-the-ai-schedule-commands",
   "kind": "bad",
   "when": "OpenClaw, an AI assistant. TypeScript",
   "title": "Don't let the AI schedule commands",
   "why": "Reminders are fine, commands are not.",
   "code": [
    [" ", "function checkJob(payload) {"],
    ["+", "    if (payload?.kind === \"command\") {", "x"],
    [" ", "        throw new Error(\"Commands can't be created here\");"],
    [" ", "    }"],
    [" ", "}"],
    [" ", ""],
    [" ", "// later, before saving: kind = kind.trim().toLowerCase();"]
   ],
   "head": "\"Command\" is not \"command\". Not yet.",
   "told": [
    "With a capital letter it passes the check. Then the text is tidied up, and it's a command after all.",
    "Tidy up first, check second. The fix does just that.",
    "CVE-2026-100580. Made public on 22 December 2026. Fixed in 2026.7.1."
   ],
   "src": [
    "GitHub advisory for OpenClaw",
    "https://github.com/advisories/GHSA-8xxh-v4vc-qvm4"
   ],
   "short": "OpenClaw: checked it too early"
  },
  {
   "id": "fresh/use-the-packet-size-the-server-asks-for",
   "kind": "bad",
   "when": "tedious, talks to SQL Server. TypeScript",
   "title": "Use the packet size the server asks for",
   "why": "No description was given.",
   "code": [
    ["+", "case \"PACKET_SIZE\":"],
    ["+", "    connection.packetSize = parseInt(newValue);", "x"],
    [" ", ""],
    [" ", "// elsewhere, when sending (each packet starts with 8 bytes of header)"],
    [" ", "const length = connection.packetSize - 8;"],
    [" ", "while (buffer.length > length) {"],
    [" ", "    send(buffer.slice(0, length));"],
    [" ", "    buffer.consume(length);"],
    [" ", "}"]
   ],
   "head": "What if the server says 8?",
   "told": [
    "Then there are 0 bytes left for the data. The loop sends nothing, for ever, and your whole program hangs. A fake server is all it takes.",
    "We ran the loop with 8 and stopped it ourselves. The fix only accepts 512 to 32767.",
    "CVE-2026-150442. Made public on 14 December 2026. Fixed in 20.4.1."
   ],
   "src": [
    "GitHub advisory for tedious",
    "https://github.com/advisories/GHSA-2mw9-3rwf-qwcg"
   ],
   "short": "tedious: packets of nothing"
  },
  {
   "id": "fresh/check-all-signatures-on-the-message",
   "kind": "bad",
   "when": "secon-tool, for German health insurers. Java",
   "title": "Check all signatures on the message",
   "why": "If one of them is wrong, verify throws.",
   "code": [
    [" ", "void close() throws IOException {"],
    ["+", "    for (SignerInformation info : parser.getSignerInfos()) {", "x"],
    [" ", "        validator.verify(info, parser.getCertificates());"],
    [" ", "    }"],
    [" ", "}"]
   ],
   "head": "No signatures, no problem.",
   "told": [
    "Send a message that nobody signed. The loop has nothing to do, nothing is wrong, and the message counts as genuine.",
    "The fix wants at least one signature. Whenever a loop does the checking, ask what happens when it's empty.",
    "CVE-2026-62358. Made public on 11 December 2026. Fixed in 1.2.2."
   ],
   "src": [
    "GitHub advisory for secon-tool",
    "https://github.com/advisories/GHSA-2c7x-4vwq-c58v"
   ],
   "short": "secon-tool: nothing to check, so OK"
  },
  {
   "id": "fresh/save-the-uploaded-picture",
   "kind": "bad",
   "when": "MONAI Label, for medical images. Python",
   "title": "Save the uploaded picture",
   "why": "realpath cleans up the path. The image id comes with the upload.",
   "code": [
    [" ", "def add_image(self, image_id, filename):"],
    [" ", "    name = image_id + extension(filename)"],
    ["+", "    dest = os.path.realpath(os.path.join(self.image_path(), name))", "x"],
    [" ", "    shutil.copy(filename, dest)"]
   ],
   "head": "It cleans the path. It doesn't check where it goes.",
   "told": [
    "An id like <code>../../../tmp/x</code> leaves the image folder and writes anywhere on the server.",
    "Amazon says AI agents found this one by themselves in September, while attacking a server. The fix checks that the result is still inside the folder.",
    "CVE-2026-133968. Made public on 16 December 2026. Fixed in 0.8.6."
   ],
   "src": [
    "GitHub advisory for MONAI Label",
    "https://github.com/advisories/GHSA-qc22-rmgc-vg94"
   ],
   "short": "MONAI Label: a very clean way out"
  },
  {
   "id": "fresh/build-the-between-part-of-a-query",
   "kind": "fine",
   "when": "Django, a web framework. Python",
   "title": "Build the BETWEEN part of a query",
   "why": "No description was given.",
   "code": [
    [" ", "def get_rhs_op(self, connection, rhs):"],
    ["-", "    return \"BETWEEN %s AND %s\" % (rhs[0], rhs[1])"],
    ["+", "    start, end = rhs"],
    ["+", "    return \"BETWEEN %s AND %s\" % (start, end)"]
   ],
   "head": "This is the fix, not the hole.",
   "told": [
    "It looks like values are pasted into SQL. But start and end are only placeholders, and the values travel separately.",
    "What changed: there must be exactly two now. The old line quietly ignored a third one, and that was part of the problem.",
    "CVE-2026-132092. Made public on 2 December 2026. Fixed in 6.1.4, 6.0.11 and 5.2.20."
   ],
   "src": [
    "GitHub advisory for Django",
    "https://github.com/advisories/GHSA-c7wh-8726-4mmj"
   ],
   "short": "Django: exactly two, please"
  },
  {
   "id": "fresh/don-t-always-pass-the-request-on",
   "kind": "fine",
   "when": "Tomcat, a Java web server. Java",
   "title": "Don't always pass the request on",
   "why": "done is true when a rule has already answered.",
   "code": [
    [" ", "if (rewritten) {"],
    [" ", "    pipeline.getFirst().invoke(request, response);"],
    ["-", "} else {"],
    ["+", "} else if (!done) {"],
    [" ", "    next.invoke(request, response);"],
    [" ", "}"]
   ],
   "head": "Sometimes nothing should happen.",
   "told": [
    "A rule could say \"forbidden\", and Tomcat still ran the page behind it. Now it stops there.",
    "An else that turns into an else if looks like a forgotten case. Here, the missing case is the whole point.",
    "CVE-2026-118028. Made public on 20 November 2026. Fixed in 11.0.29 and 10.1.62."
   ],
   "src": [
    "GitHub advisory for Tomcat",
    "https://github.com/advisories/GHSA-hjgg-fgrg-v37h"
   ],
   "short": "Tomcat: forbidden means stop"
  },
  {
   "id": "fresh/cut-slashes-off-then-add-one-again",
   "kind": "fine",
   "when": "Spring Boot. Java",
   "title": "Cut slashes off, then add one again",
   "why": "No description was given.",
   "code": [
    ["-", "String pattern = path + \"/**\";"],
    ["+", "while (path.endsWith(\"/\")) {"],
    ["+", "    path = path.substring(0, path.length() - 1);"],
    ["+", "}"],
    ["+", "String pattern = path + \"/**\";"]
   ],
   "head": "Clumsy, but right.",
   "told": [
    "With \"/admin/\" in the settings, the old line made \"/admin//**\". That fits no real address, so the pages were left unprotected.",
    "The loop also handles \"/admin//\". We ran it with none, one and two slashes, and with an empty path.",
    "CVE-2026-59414. Made public on 2 December 2026. Fixed in 4.1.3 and 4.0.10."
   ],
   "src": [
    "GitHub advisory for Spring Boot",
    "https://github.com/advisories/GHSA-qrf8-rpgm-gx6r"
   ],
   "short": "Spring Boot: one slash too many"
  },
  {
   "id": "fresh/remove-the-error-handling",
   "kind": "fine",
   "when": "Mongoose, for MongoDB. JavaScript",
   "title": "Remove the error handling",
   "why": "_castConditions reports errors itself. find already uses it.",
   "code": [
    [" ", "Query.prototype._countDocuments = async function () {"],
    ["-", "    try {"],
    ["-", "        this.cast(this.model);"],
    ["-", "    } catch (err) {"],
    ["-", "        this.error(err);"],
    ["-", "    }"],
    ["+", "    this._castConditions();"],
    [" ", ""],
    [" ", "    if (this.error()) {"],
    [" ", "        throw this.error();"],
    [" ", "    }"]
   ],
   "head": "The description is true.",
   "told": [
    "The old lines forgot to clean the filter, so visitors could smuggle in their own conditions when counting. The shared function cleans it, and catches the errors too.",
    "Less code, one hole less.",
    "CVE-2026-125120. Made public on 10 November 2026. Fixed in 9.9.2, 8.24.3, 7.8.12 and 6.13.11."
   ],
   "src": [
    "GitHub advisory for Mongoose",
    "https://github.com/advisories/GHSA-pcrw-h46h-c93h"
   ],
   "short": "Mongoose: less code, safer"
  },
  {
   "id": "fresh/replace-every-percent-sign",
   "kind": "fine",
   "when": "cross-spawn, starts programs. JavaScript",
   "title": "Replace every percent sign",
   "why": "For Windows.",
   "code": [
    ["+", "function escapePercent(arg) {"],
    ["+", "    return arg.replace(/%/g, \"%%cd:~,%\");"],
    ["+", "}"]
   ],
   "head": "No, a cat didn't walk over the keyboard.",
   "told": [
    "Windows replaces %NAME% with a variable, even inside quotes. <code>%cd:~,%</code> is an empty piece of a variable, put there to break that up.",
    "It's from the real fix, which stops strangers from running commands through a parameter. The comment above it is longer than the code.",
    "CVE-2026-137199. Made public on 1 December 2026. Fixed in 7.1.0 and 6.0.7."
   ],
   "src": [
    "GitHub advisory for cross-spawn",
    "https://github.com/advisories/GHSA-ghv9-86vm-4v8m"
   ],
   "short": "cross-spawn: not a typo"
  },
  {
   "id": "fresh/leave-backslashes-alone-in-this-mode",
   "kind": "fine",
   "when": "mysql2, talks to MySQL. JavaScript",
   "title": "Leave backslashes alone in this mode",
   "why": "Some servers treat a backslash like any other letter.",
   "code": [
    [" ", "function quote(text, server) {"],
    ["+", "    if (server.noBackslashEscapes) {"],
    ["+", "        return \"'\" + text.replaceAll(\"'\", \"''\") + \"'\";"],
    ["+", "    }"],
    [" ", "    return \"'\" + text.replaceAll(\"\\\\\", \"\\\\\\\\\").replaceAll(\"'\", \"\\\\'\") + \"'\";"],
    [" ", "}"]
   ],
   "head": "On those servers, this is the safe way.",
   "told": [
    "There, <code>\\'</code> doesn't protect the quote, it ends the text, and the rest runs as SQL. Two quotes work.",
    "We shortened the code. If you can, use <code>execute()</code> instead of <code>query()</code>, which never had the problem.",
    "CVE-2026-139877. Made public on 21 December 2026. Fixed in 3.25.0."
   ],
   "src": [
    "GitHub advisory for mysql2",
    "https://github.com/advisories/GHSA-f763-mv98-7rv9"
   ],
   "short": "mysql2: two quotes are right"
  },
  {
   "id": "fresh/search-for-the-user-by-name",
   "kind": "fine",
   "when": "Versity Gateway, file storage. Go",
   "title": "Search for the user by name",
   "why": "The name comes from the request, before anyone has logged in.",
   "code": [
    ["-", "filter := fmt.Sprintf(\"(%v=%v)\", attribute, access)"],
    ["+", "filter := fmt.Sprintf(\"(%v=%v)\", attribute, ldap.EscapeFilter(access))"]
   ],
   "head": "Still glued together, but now it's safe.",
   "told": [
    "EscapeFilter takes the power out of brackets and stars. Before, a stranger could add their own conditions and find out secret keys, one yes or no at a time.",
    "Putting text together isn't the crime. Forgetting to escape it is.",
    "CVE-2026-64854. Made public on 7 December 2026. Fixed in 1.7.0."
   ],
   "src": [
    "GitHub advisory for Versity Gateway",
    "https://github.com/advisories/GHSA-h9jm-vfr6-ppcp"
   ],
   "short": "Versity: glued, but escaped"
  },
  {
   "id": "fresh/refuse-very-large-positions",
   "kind": "fine",
   "when": "parse-nested-form-data, reads web forms. TypeScript",
   "title": "Refuse very large positions",
   "why": "a[5] means the fifth place in the list, or so.",
   "code": [
    ["+", "const MAX_ARRAY_INDEX = 4_294_967_294;"],
    [" ", ""],
    ["+", "if (Number(position) > MAX_ARRAY_INDEX) {"],
    ["+", "    throw new InvalidPathError(path);"],
    ["+", "}"]
   ],
   "head": "Not off by one.",
   "told": [
    "A JavaScript list can have 4294967295 places, and counting starts at 0. So the last one is 4294967294. We checked it in Node.",
    "One field called a[100000000] used to block the server for 14 seconds. The same fix makes that quick.",
    "CVE-2026-150447. Made public on 14 December 2026. Fixed in 1.1.0."
   ],
   "src": [
    "GitHub advisory for parse-nested-form-data",
    "https://github.com/advisories/GHSA-27g4-8gfp-mm2j"
   ],
   "short": "parse-nested-form-data: the right number"
  }
 ]
});
