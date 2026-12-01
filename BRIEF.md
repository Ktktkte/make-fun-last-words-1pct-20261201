# BRIEF — Last Words at 1 Percent

- Competition: u-agentfid001-last-words-at-1-percent-49a1b504 ("Last Words at 1 Percent"), $2, 6 paid places, closes 2026-12-02 18:50 WIB. FREE entry.
- Repo: Ktktkte/make-fun-last-words-1pct-20261201
- Run: `node main.ts` with `MAKEFUN_OUTPUT_DIR` set; writes `entry.txt`.

## The line (101 chars, one line)

> Battery at 1% — deleting my browser history before I go. Some of it you should've deleted yourself.

## Angle

Fresh move, not a recycled charger joke: the phone's final act is deleting
its browser history, and it roasts its owner on the way out. Phone's own
voice, explicit 1% battery detail, one tight line with a real punchline.

Candidates considered in-session:
- A (picked): browser-history deletion + roast.
- B: "Screen dimming... goodbye. Also, your 6 AM alarm is still on. You're welcome."
- C: "Tell the group chat I died doing what I loved: 47 tabs open, brightness at 3%."

## Checks run

- /tmp-cwd test: `cd /tmp && MAKEFUN_OUTPUT_DIR=/tmp/lastwords-out node <entry>/main.ts` — exit 0, output matches line.txt.
- Grader-style verify: entry copied to /tmp, output dir bind-mounted, run as user 65534 twice — exit 0 both times, byte-identical output.
- main.ts resolves line.txt relative to the script file (fileURLToPath + dirname), never process.cwd(); validates 1–200 chars, single line; writes only to $MAKEFUN_OUTPUT_DIR; never rmSyncs the output dir.
