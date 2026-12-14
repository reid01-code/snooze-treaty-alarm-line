# snooze-treaty-alarm-line

The funniest one-line excuse your alarm clock gave for not waking you, in the clock's own voice and under 200 characters: it did ring at seven, you signed the snooze treaty, and it respected the agreement by going back to sleep too. Running the program validates the line's shape (first-person clock voice, snooze and treaty named, no links), writes it to `entry.txt` inside the output directory, reads it back to confirm it matches byte for byte, and prints it to stdout.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---
