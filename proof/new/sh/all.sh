#!/bin/bash
# Runs the claims behind the Shell questions, in a throwaway folder
w=$(mktemp -d); cd "$w" || exit 1; t(){ echo "--- $1"; }
t cd; mkdir box; (cd box; touch a b; cd /srv/build/output_x 2>/dev/null; rm -rf ./*; echo "left: $(ls | wc -l)")
t mv; mkdir inbox archive; touch "inbox/my dog.jpg"; for photo in inbox/*.jpg; do mv $photo archive/; done 2>&1; ls inbox
t gt; mkdir g; (cd g; used=10; if [ $used > 90 ]; then echo warns; fi; ls)
t pipe; printf 'ERROR a\nok\nERROR b\n' > app.log; errors=0; cat app.log | while read -r line; do [[ $line == *ERROR* ]] && errors=$((errors + 1)); done; echo "$errors errors"
t local; bash -c 'set -e; deploy(){ local version=$(cat VERSION); echo "Deploying $version"; }; deploy' 2>/dev/null
t sort; printf 'b\na\n' > words.txt; sort words.txt > words.txt; wc -c < words.txt
t pipefail; false | gzip > s.gz && echo "Backup OK"; zcat s.gz | wc -c
t n; tag=; if [ -n $tag ]; then echo released; fi
t octal; month=07; echo $((month + 1)); (month=08; echo $((month + 1))) 2>&1 | sed 's/.*: 08/08/'
t find; mkdir -p f/sub; (cd f; touch a.log sub/b.log; find . -name *.log -print; touch c.log; find . -name *.log -print 2>&1 | head -1)
t order; imp(){ echo out; echo err >&2; }; imp 2>&1 > import.log; echo "log: $(cat import.log)"
t ssh; printf '1\n2\n3\n' > servers.txt; fake(){ cat > /dev/null; }; while read -r s; do echo "Checking $s"; fake "$s"; done < servers.txt
t default; for P in unset "" 90; do PORT=$P; [ "$P" = unset ] && unset PORT; PORT=${PORT:-8080}; echo -n "$PORT "; done; echo
t dbl; for name in "John Smith" ""; do if [[ $name == J* ]]; then echo yes; else echo no; fi; done
t colon; i=$(stat -c %i app.log); : > app.log; echo "$(wc -c < app.log) bytes, same $([ $i = $(stat -c %i app.log) ] && echo yes)"
t args; n(){ echo $#; }; o(){ n $*; }; k(){ n "$@"; }; o "my file"; k "my file"
t trap; bash -c 'set -e; tmp=$(mktemp); echo $tmp > where; trap '"'"'rm -f "$tmp"'"'"' EXIT; false; echo no'; [ -e "$(cat where)" ] || echo "file gone"
t true; bash -c 'set -e; false || true; echo went on'
t brace; mkdir -p app/{src,test,docs}; ls app | tr '\n' ' '; echo
t read; echo 1.2 > VERSION; [ "$(cat VERSION)" = "$(< VERSION)" ] && echo same
rm -rf "$w"
