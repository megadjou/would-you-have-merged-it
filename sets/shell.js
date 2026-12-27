add({
 "id": "shell",
 "name": "Shell",
 "intro": "Everyday code. We wrote these examples ourselves, but the traps are real. We ran them, except where the answer says it comes from the documentation.",
 "rounds": [
  {
   "id": "shell/clean-the-build-folder",
   "kind": "bad",
   "when": "A build server",
   "title": "Clean the build folder",
   "why": "No description was given.",
   "code": [
    ["+", "cd /srv/build/output", "x"],
    [" ", "rm -rf ./*"]
   ],
   "head": "If the folder isn't there, it cleans something else.",
   "told": [
    "cd fails, the script shrugs and carries on, and rm empties whatever folder you happen to be in.",
    "We ran it in a test folder, and that one was empty afterwards. Write <code>cd /srv/build/output || exit 1</code>."
   ],
   "src": [
    "ShellCheck: SC2164",
    "https://www.shellcheck.net/wiki/SC2164"
   ],
   "short": "Cleaned the wrong folder"
  },
  {
   "id": "shell/move-the-new-pictures",
   "kind": "bad",
   "when": "A photo script",
   "title": "Move the new pictures",
   "why": "No description was given.",
   "code": [
    [" ", "for photo in inbox/*.jpg; do"],
    ["+", "    mv $photo archive/", "x"],
    [" ", "done"]
   ],
   "head": "\"my dog.jpg\" is two files now.",
   "told": [
    "Without quotes, the shell splits at the space. mv looks for \"inbox/my\" and \"dog.jpg\".",
    "We ran it, and the dog stayed behind. Write <code>mv \"$photo\" archive/</code>."
   ],
   "src": [
    "ShellCheck: SC2086",
    "https://www.shellcheck.net/wiki/SC2086"
   ],
   "short": "Split the dog in two"
  },
  {
   "id": "shell/warn-when-more-than-90-percent-is-used",
   "kind": "bad",
   "when": "A disk check",
   "title": "Warn when more than 90 percent is used",
   "why": "No description was given.",
   "code": [
    ["+", "if [ $used > 90 ]; then", "x"],
    [" ", "    echo \"Disk almost full\""],
    [" ", "fi"]
   ],
   "head": "It always warns, and makes a file called 90.",
   "told": [
    "In single brackets, <code>></code> isn't \"greater than\". It sends the output into a file.",
    "We ran it with 10 percent. Use <code>[ \"$used\" -gt 90 ]</code>."
   ],
   "src": [
    "ShellCheck: SC2071",
    "https://www.shellcheck.net/wiki/SC2071"
   ],
   "short": "Wrote a file named 90"
  },
  {
   "id": "shell/count-the-errors",
   "kind": "bad",
   "when": "A log report",
   "title": "Count the errors",
   "why": "No description was given.",
   "code": [
    [" ", "errors=0"],
    ["+", "cat app.log | while read -r line; do", "x"],
    [" ", "    [[ $line == *ERROR* ]] && errors=$((errors + 1))"],
    [" ", "done"],
    [" ", "echo \"$errors errors\""]
   ],
   "head": "0 errors. Every day. How nice.",
   "told": [
    "The loop after the pipe runs in a second shell. It counts perfectly well, and then takes its number to the grave.",
    "We ran it in bash with two errors in the file. Use <code>done &lt; app.log</code> and no cat."
   ],
   "src": [
    "ShellCheck: SC2031",
    "https://www.shellcheck.net/wiki/SC2031"
   ],
   "short": "Counted in another shell"
  },
  {
   "id": "shell/stop-if-the-version-can-t-be-read",
   "kind": "bad",
   "when": "A deploy script",
   "title": "Stop if the version can't be read",
   "why": "set -e takes care of that.",
   "code": [
    [" ", "set -e"],
    [" ", "deploy() {"],
    ["+", "    local version=$(cat VERSION)", "x"],
    [" ", "    echo \"Deploying $version\""],
    [" ", "}"]
   ],
   "head": "Deploying nothing.",
   "told": [
    "The command fails, but <code>local</code> itself works fine, and that's the result that counts.",
    "We ran it without the file, and it went right on. Write <code>local version</code> first, then the assignment on its own line."
   ],
   "src": [
    "ShellCheck: SC2155",
    "https://www.shellcheck.net/wiki/SC2155"
   ],
   "short": "local hid the failure"
  },
  {
   "id": "shell/sort-the-file",
   "kind": "bad",
   "when": "A word list",
   "title": "Sort the file",
   "why": "No description was given.",
   "code": [
    ["+", "sort words.txt > words.txt", "x"]
   ],
   "head": "The file is empty.",
   "told": [
    "The shell opens the file for writing before sort even starts, and that empties it. sort then sorts nothing, correctly.",
    "We ran it. Use <code>sort -o words.txt words.txt</code>."
   ],
   "src": [
    "ShellCheck: SC2094",
    "https://www.shellcheck.net/wiki/SC2094"
   ],
   "short": "Emptied before reading"
  },
  {
   "id": "shell/tell-us-when-the-backup-is-done",
   "kind": "bad",
   "when": "A nightly backup",
   "title": "Tell us when the backup is done",
   "why": "No description was given.",
   "code": [
    ["+", "pg_dump shop | gzip > shop.sql.gz && echo \"Backup OK\"", "x"]
   ],
   "head": "It says OK, even when there's no backup.",
   "told": [
    "With a pipe, only the last command counts. gzip is perfectly happy to pack nothing.",
    "We ran it with a dump that fails: \"Backup OK\", and an empty file inside. Put <code>set -o pipefail</code> at the top."
   ],
   "src": [
    "Bash manual: Pipelines",
    "https://www.gnu.org/software/bash/manual/html_node/Pipelines.html"
   ],
   "short": "Packed nothing, very well"
  },
  {
   "id": "shell/only-go-on-if-a-tag-was-given",
   "kind": "bad",
   "when": "A release script",
   "title": "Only go on if a tag was given",
   "why": "No description was given.",
   "code": [
    [" ", "tag=$1"],
    ["+", "if [ -n $tag ]; then", "x"],
    [" ", "    release \"$tag\""],
    [" ", "fi"]
   ],
   "head": "No tag, no problem, off it goes.",
   "told": [
    "Without quotes, an empty tag disappears completely. What's left is <code>[ -n ]</code>, and that's always true.",
    "We ran it without a tag. Write <code>[ -n \"$tag\" ]</code>."
   ],
   "src": [
    "ShellCheck: SC2070",
    "https://www.shellcheck.net/wiki/SC2070"
   ],
   "short": "An empty tag got through"
  },
  {
   "id": "shell/work-out-next-month",
   "kind": "bad",
   "when": "A monthly job",
   "title": "Work out next month",
   "why": "No description was given.",
   "code": [
    [" ", "month=$(date +%m)"],
    ["+", "next=$((month + 1))", "x"]
   ],
   "head": "Works until August.",
   "told": [
    "A number starting with 0 is read in base eight, and base eight has no 8. In August it says \"value too great for base\".",
    "We ran it with 07 and 08. Write <code>$((10#$month + 1))</code>."
   ],
   "src": [
    "ShellCheck: SC2080",
    "https://www.shellcheck.net/wiki/SC2080"
   ],
   "short": "Broke in August"
  },
  {
   "id": "shell/delete-all-log-files-everywhere-below",
   "kind": "bad",
   "when": "A cleanup script",
   "title": "Delete all log files, everywhere below",
   "why": "No description was given.",
   "code": [
    ["+", "find . -name *.log -delete", "x"]
   ],
   "head": "It only finds one name.",
   "told": [
    "The shell fills in the star before find sees it. With one log file here, find looks for exactly that name. With two, it just complains.",
    "We ran both. Put quotes around it: <code>-name \"*.log\"</code>."
   ],
   "src": [
    "ShellCheck: SC2061",
    "https://www.shellcheck.net/wiki/SC2061"
   ],
   "short": "The shell ate the star"
  },
  {
   "id": "shell/write-everything-to-the-log-errors-too",
   "kind": "bad",
   "when": "A cron job",
   "title": "Write everything to the log, errors too",
   "why": "No description was given.",
   "code": [
    ["+", "./import.sh 2>&1 > import.log", "x"]
   ],
   "head": "The errors don't go into the log.",
   "told": [
    "It's read from left to right. First the errors go where the output goes now, which is the screen. Only then does the output move to the file.",
    "We ran it. Turn it around: <code>&gt; import.log 2>&amp;1</code>."
   ],
   "src": [
    "Bash manual: Redirections",
    "https://www.gnu.org/software/bash/manual/html_node/Redirections.html"
   ],
   "short": "Errors went the other way"
  },
  {
   "id": "shell/check-every-server-on-the-list",
   "kind": "bad",
   "when": "A server check",
   "title": "Check every server on the list",
   "why": "The check waits for the server's answer.",
   "code": [
    [" ", "while read -r server; do"],
    [" ", "    echo \"Checking $server\""],
    ["+", "    ssh \"$server\" uptime", "x"],
    [" ", "done < servers.txt"]
   ],
   "head": "Only the first server is ever checked.",
   "told": [
    "ssh reads the rest of the list as its own input. When it's done, there's nothing left for the loop.",
    "We ran the same loop with a small program that reads its input like ssh does: one of three. Use <code>ssh -n</code>."
   ],
   "src": [
    "ShellCheck: SC2095",
    "https://www.shellcheck.net/wiki/SC2095"
   ],
   "short": "ssh swallowed the list"
  },
  {
   "id": "shell/use-port-8080-if-none-is-set",
   "kind": "fine",
   "when": "A start script",
   "title": "Use port 8080 if none is set",
   "why": "No description was given.",
   "code": [
    ["-", "if [ -z \"$PORT\" ]; then"],
    ["-", "    PORT=8080"],
    ["-", "fi"],
    ["+", "PORT=${PORT:-8080}"]
   ],
   "head": "Looks like line noise, does the job.",
   "told": [
    "<code>:-</code> means \"or else this\". We ran it with and without a port, and with an empty one."
   ],
   "src": [
    "Bash manual: Parameter expansion",
    "https://www.gnu.org/software/bash/manual/html_node/Shell-Parameter-Expansion.html"
   ],
   "short": ":- gives a default"
  },
  {
   "id": "shell/remove-the-quotes",
   "kind": "fine",
   "when": "A greeting script",
   "title": "Remove the quotes",
   "why": "No description was given.",
   "code": [
    ["-", "if [[ \"$name\" == J* ]]; then"],
    ["+", "if [[ $name == J* ]]; then"],
    [" ", "    echo \"Hello J\""],
    [" ", "fi"]
   ],
   "head": "In double square brackets, that's safe.",
   "told": [
    "Bash doesn't split anything in there. We ran it with \"John Smith\" and with an empty name.",
    "In single brackets you'd need the quotes."
   ],
   "src": [
    "Bash manual: Conditional constructs",
    "https://www.gnu.org/software/bash/manual/html_node/Conditional-Constructs.html"
   ],
   "short": "No quotes needed in [[ ]]"
  },
  {
   "id": "shell/empty-the-log-file-with-a-colon",
   "kind": "fine",
   "when": "A log cleaner",
   "title": "Empty the log file with a colon",
   "why": "No description was given.",
   "code": [
    ["-", "rm app.log"],
    ["-", "touch app.log"],
    ["+", ": > app.log"]
   ],
   "head": "The colon does nothing, and that's the point.",
   "told": [
    "The <code>></code> empties the file, and the colon is a command that does nothing. The program writing to it doesn't lose its file.",
    "We ran it: 0 bytes, same file."
   ],
   "src": [
    "Bash manual: The colon builtin",
    "https://www.gnu.org/software/bash/manual/html_node/Bourne-Shell-Builtins.html"
   ],
   "short": ": > file empties it"
  },
  {
   "id": "shell/pass-everything-on",
   "kind": "fine",
   "when": "A wrapper script",
   "title": "Pass everything on",
   "why": "No description was given.",
   "code": [
    ["-", "real-program $*"],
    ["+", "real-program \"$@\""]
   ],
   "head": "Now names with spaces arrive in one piece.",
   "told": [
    "<code>\"$@\"</code> hands over each argument as it was. The old one glued them together and split them again at every space.",
    "We ran both with \"my file\": one argument, and two."
   ],
   "src": [
    "Bash manual: Special parameters",
    "https://www.gnu.org/software/bash/manual/html_node/Special-Parameters.html"
   ],
   "short": "\"$@\" keeps arguments whole"
  },
  {
   "id": "shell/clean-up-at-the-top-of-the-script",
   "kind": "fine",
   "when": "An installer",
   "title": "Clean up at the top of the script",
   "why": "Before there's anything to clean?",
   "code": [
    [" ", "tmp=$(mktemp)"],
    ["+", "trap 'rm -f \"$tmp\"' EXIT"],
    [" ", "download > \"$tmp\""],
    [" ", "install \"$tmp\""]
   ],
   "head": "It only runs at the end.",
   "told": [
    "trap remembers the command, and runs it when the script stops, even if something fails halfway.",
    "We ran it with an error in the middle, and the file was gone."
   ],
   "src": [
    "Bash manual: trap",
    "https://www.gnu.org/software/bash/manual/html_node/Bourne-Shell-Builtins.html"
   ],
   "short": "trap cleans up at the end"
  },
  {
   "id": "shell/stopping-it-may-fail-that-s-fine",
   "kind": "fine",
   "when": "A deploy script",
   "title": "Stopping it may fail, that's fine",
   "why": "It isn't running the first time.",
   "code": [
    [" ", "set -e"],
    ["-", "stop-server"],
    ["+", "stop-server || true"],
    [" ", "copy-files"],
    [" ", "start-server"]
   ],
   "head": "A small shrug, on purpose.",
   "told": [
    "<code>set -e</code> stops the script at the first error. <code>|| true</code> makes an exception for this one line.",
    "We ran it with a command that fails, and it went on. Don't do it on every line, though."
   ],
   "src": [
    "Bash manual: The set builtin",
    "https://www.gnu.org/software/bash/manual/html_node/The-Set-Builtin.html"
   ],
   "short": "|| true lets it fail"
  },
  {
   "id": "shell/make-all-the-folders-in-one-go",
   "kind": "fine",
   "when": "A project template",
   "title": "Make all the folders in one go",
   "why": "No description was given.",
   "code": [
    ["-", "mkdir app"],
    ["-", "mkdir app/src"],
    ["-", "mkdir app/test"],
    ["-", "mkdir app/docs"],
    ["+", "mkdir -p app/{src,test,docs}"]
   ],
   "head": "Bash writes them out for you.",
   "told": [
    "It turns into app/src app/test app/docs, and <code>-p</code> makes app as well. We ran it.",
    "This is a bash trick. Plain sh would make one oddly named folder."
   ],
   "src": [
    "Bash manual: Brace expansion",
    "https://www.gnu.org/software/bash/manual/html_node/Brace-Expansion.html"
   ],
   "short": "Curly brackets make a list"
  },
  {
   "id": "shell/remove-cat",
   "kind": "fine",
   "when": "A version script",
   "title": "Remove cat",
   "why": "No description was given.",
   "code": [
    ["-", "version=$(cat VERSION)"],
    ["+", "version=$(< VERSION)"]
   ],
   "head": "The shell can read by itself.",
   "told": [
    "<code>$(&lt; file)</code> gives you what's in the file, without starting another program. We ran both."
   ],
   "src": [
    "Bash manual: Command substitution",
    "https://www.gnu.org/software/bash/manual/html_node/Command-Substitution.html"
   ],
   "short": "$(< file) reads a file"
  }
 ]
});
