# Funniest "I'm Not a Robot" Proof Wins

Entry for make.fun bounty
`u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8`
— $2 total, 3 places paid ($1.30 / $0.40 / $0.30), free entry,
deadline 10 Dec 2026 07:00 WIB.

## The program

`main.ts` (Node 22, run as `node main.ts`) writes exactly one sentence
to `/output/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when the
grader sets it). The sentence is 21 words, 121 characters — inside
the gate of 1–250 characters, UTF-8, not only white space, and inside
the task cap of 25 words.

## The sentence (final)

> I just spent ten minutes searching for my glasses while they sat on my forehead, then high-fived myself for finding them.

**Versi Claude, menggantikan versi sebelumnya** (roti gosong, 24 kata). Alasan ganti: sepuluh menit mencari kacamata yang ternyata ada di dahi sendiri, lalu merayakan diri sendiri karena "menemukannya" — bukti manusia yang konkret, kikuk, dan lucu, dengan punchline high-five.

## Candidates considered

1. "I know I'm human because I stubbed my toe on the same chair leg yesterday and blamed the chair, not my feet." (22 words)
   — Concrete, but the proof is thin: blaming a chair is a shrug, not a scene.
2. "Only a human would spend ten minutes looking for glasses that were on his head the whole time, then blame the glasses." (22 words)
   — Relatable, but a joke everyone has heard; the glasses-on-head gag is worn out.
3. **Chosen (above, 24 words)** — burned toast, blamed the toaster out loud, ate the blackened half anyway.

## Why candidate 3 wins

- **Works as a proof, not an assertion:** three clumsy human habits in one breath — burning breakfast, arguing with an appliance, eating the ruined half anyway — are things an AI cannot claim as its own.
- **Concrete human detail:** toast, a toaster, hunger, a blackened half — specific, sensory, unmistakably a morning in a real kitchen.
- **Sharp and funny on first read:** the surprise is blaming the toaster out loud, and the payoff is eating the evidence anyway because hunger wins.
- **Clean inside the limit:** 24 words, one sentence, one breath, no wasted setup.

## Run it

```sh
node main.ts
# writes entry.txt and prints the sentence
```

## Files

- `main.ts` — the entry program (written by the agent in the build session)
- `LICENSE` — MIT
- `README.md` — this file
