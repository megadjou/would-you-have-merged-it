add({
 "id": "classics",
 "name": "Famous ones",
 "intro": "True stories. Real code, or close to it, with a few names changed so you can't guess.",
 "rounds": [
  {
   "id": "classics/add-a-reset-option-to-the-start-script",
   "kind": "bad",
   "when": "A games app for Linux, 2010s",
   "title": "Add a reset option to the start script",
   "why": "If the install is broken, delete the app's own folder and start fresh. The script finds its folder from where it was started.",
   "code": [
    [" ", "#!/bin/bash"],
    ["+", "# work out where this script lives"],
    ["+", "APPROOT=\"$(cd \"${0%/*}\" && echo $PWD)\"", "x2"],
    ["+", ""],
    ["+", "reset_app() {"],
    ["+", "    # Scary!"],
    ["+", "    rm -rf \"$APPROOT/\"*", "x"],
    ["+", "}"]
   ],
   "head": "It deleted everything the user owned.",
   "told": [
    "This is Steam for Linux. If the folder had been moved, the first line failed and APPROOT was empty. So the script ran <code>rm -rf \"/\"*</code>, starting from the top of the whole computer.",
    "One player lost all his files, including the 3 TB drive he backed everything up to. Valve said a handful of users had reported it, and added checks.",
    "The comment is real. Somebody wrote \"Scary!\" and kept going."
   ],
   "near": "You picked the line that went wrong first. That counts.",
   "src": [
    "Slashdot, 2015",
    "https://linux.slashdot.org/story/15/01/16/1429201/steam-for-linux-bug-wipes-out-all-of-a-users-files"
   ],
   "short": "Deleted everything the user owned"
  },
  {
   "id": "classics/make-1-sqrt-x-faster-for-lighting",
   "kind": "fine",
   "when": "A 3D shooter, 1999",
   "title": "Make 1 / sqrt(x) faster for lighting",
   "why": "We need this a huge number of times per second, and dividing is slow. The result is a tiny bit off, but nobody will see it.",
   "code": [
    ["+", "float inv_sqrt(float number) {"],
    ["+", "    long i;"],
    ["+", "    float x2, y;"],
    ["+", "    x2 = number * 0.5F;"],
    ["+", "    y  = number;"],
    ["+", "    i  = *(long *)&y;   // evil floating point bit level hacking"],
    ["+", "    i  = 0x5f3759df - (i >> 1);   // what the fuck?"],
    ["+", "    y  = *(float *)&i;"],
    ["+", "    y  = y * (1.5F - (x2 * y * y));   // 1st iteration"],
    ["+", "    return y;"],
    ["+", "}"]
   ],
   "head": "It was brilliant.",
   "told": [
    "This is from Quake III Arena, and both comments are real. It treats the number's raw bits as an integer, subtracts from a magic constant and gets a very good first guess. One correction later, it's never more than 0.18% off.",
    "The code became famous when the game's source was released in 2005. For a while nobody was even sure who had written it.",
    "Reject it today, though. Modern chips do this in hardware, and on many computers <code>long</code> is now twice as big, which breaks it."
   ],
   "src": [
    "Wikipedia: Fast inverse square root",
    "https://en.wikipedia.org/wiki/Fast_inverse_square_root"
   ],
   "short": "Famous, and it worked"
  },
  {
   "id": "classics/fix-warnings-from-the-memory-checker",
   "kind": "bad",
   "when": "A security library in a Linux system, 2006",
   "title": "Fix warnings from the memory checker",
   "why": "The checker complains that these two lines use memory nobody has filled in. I asked on the library's mailing list, and was told they're in favour of removing them if it helps.",
   "code": [
    [" ", "static void rand_add(const void *buf, int num, double add)"],
    [" ", "    ..."],
    [" ", "        MD_Update(&m, local_md, MD_DIGEST_LENGTH);"],
    ["-", "        MD_Update(&m, buf, j);", "x"],
    [" ", "        MD_Final(&m, local_md);"],
    [" ", ""],
    [" ", "static int rand_bytes(unsigned char *buf, int num)"],
    [" ", "    ..."],
    ["-", "        MD_Update(&m, buf, j);   /* purify complains */", "x3"],
    [" ", "        MD_Final(&m, local_md);"]
   ],
   "head": "Secret keys became guessable for almost two years.",
   "told": [
    "This is Debian's copy of OpenSSL. The first line was how randomness got in at all. Without it, the only thing still changing was the process number, so there were just 32,767 possible keys of each type. You could try them all.",
    "It reached Ubuntu too. In May 2008 people were told to throw away their keys and make new ones.",
    "The second line really was harmless. They look identical, and the person did ask first."
   ],
   "near": "So close. That one was harmless. Its twin, a few lines up, was the disaster.",
   "src": [
    "Russ Cox: Lessons from the Debian/OpenSSL fiasco",
    "https://research.swtch.com/openssl"
   ],
   "short": "Made secret keys guessable"
  },
  {
   "id": "classics/copy-data-to-the-display-faster",
   "kind": "fine",
   "when": "A film studio, 1983",
   "title": "Copy data to the display faster",
   "why": "The animation runs about 50% too slowly, and this loop is why. \"to\" is a hardware register, so it never moves. \"count\" is always above zero.",
   "code": [
    [" ", "send(to, from, count)"],
    [" ", "register short *to, *from;"],
    [" ", "register count;"],
    [" ", "{"],
    ["-", "    do *to = *from++; while (--count > 0);"],
    ["+", "    register n = (count + 7) / 8;"],
    ["+", "    switch (count % 8) {"],
    ["+", "    case 0: do { *to = *from++;"],
    ["+", "    case 7:      *to = *from++;"],
    ["+", "    case 6:      *to = *from++;"],
    ["+", "    case 5:      *to = *from++;"],
    ["+", "    case 4:      *to = *from++;"],
    ["+", "    case 3:      *to = *from++;"],
    ["+", "    case 2:      *to = *from++;"],
    ["+", "    case 1:      *to = *from++;"],
    ["+", "            } while (--n > 0);"],
    ["+", "    }"],
    [" ", "}"]
   ],
   "head": "It's legal, it's correct, and it has a name.",
   "told": [
    "This is Duff's device, written by Tom Duff at Lucasfilm. The <code>switch</code> jumps into the middle of the loop to deal with the leftovers, then the loop copies eight at a time.",
    "The people who wrote the C standard looked at it and decided it was allowed. Duff said he felt \"a combination of pride and revulsion\".",
    "Today your compiler does this for you, so please don't."
   ],
   "src": [
    "Tom Duff's own message",
    "https://quut.com/c/duffs-device.html"
   ],
   "short": "Horrible, legal and correct"
  },
  {
   "id": "classics/work-out-the-year-from-the-day-count",
   "kind": "bad",
   "when": "A music player, 2000s",
   "title": "Work out the year from the day count",
   "why": "The clock chip counts days since 1 January 1980. This turns the count into a year, and it handles leap years.",
   "code": [
    ["+", "year = 1980;"],
    ["+", ""],
    ["+", "while (days > 365) {", "x2"],
    ["+", "    if (IsLeapYear(year)) {"],
    ["+", "        if (days > 366) {", "x"],
    ["+", "            days -= 366;"],
    ["+", "            year += 1;"],
    ["+", "        }"],
    ["+", "    } else {"],
    ["+", "        days -= 365;"],
    ["+", "        year += 1;"],
    ["+", "    }"],
    ["+", "}"]
   ],
   "head": "Every 30 GB Zune froze on the same day.",
   "told": [
    "31 December 2008 was day 366 of a leap year. That's more than 365, so the loop keeps going. It isn't more than 366, so nothing is subtracted. The loop never ends.",
    "The cure was to let the battery run out and wait for January.",
    "The code came with a part from another company, Freescale. Toshiba's Gigabeat S used it too, and froze the same day."
   ],
   "near": "You found the loop that never ends. That counts.",
   "src": [
    "Princeton: Debugging the Zune blackout",
    "https://blog.citp.princeton.edu/2009/01/12/debugging-zune-blackout/"
   ],
   "short": "Froze every 30 GB Zune for a day"
  }
 ]
});
