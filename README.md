# Would you have merged it?

A game for programmers. There are 205 questions. Pick your language, look at a code change, and stamp it **Approved** or **Rejected**. Then find out what it would have done.

Some are disasters. Some only look like one.

**Languages:** Java, Spring, Hibernate and JPA, JavaScript, Python, C#, Rust, Kotlin, Swift, Flutter. Plus five famous ones that really happened.

## Run it

Open `index.html`. There's nothing to install or build.

## Are the answers right?

The famous ones are true stories, each with a source. The others are examples we wrote of real traps. We ran the code for nearly all of them (see `proof/`), and the few that come from official documentation say so in the game.

Found a mistake? Open an issue. That's the most useful thing you can do here.

## Add a question

Questions live in `sets/`, one file per language. A good one:

- is real code someone would write, not a trick
- has a friendly title and description that don't give it away
- is either a real problem, or something that looks wrong and is fine
- has a link to a source, and code that proves it

Never change the `id` of a question that's already there. Answers are counted under it.

## What it stores

Your answer to each question, under a random number made in your browser. No name, no email.

If you choose to sign in with Google, also your best scores, and your name and email so it knows it's you. Nobody else sees them, and one button deletes everything. The two are never linked.

The database setup is in `db/`.

MIT licence.
