# Strategy — What You'd Do With Your Last $100

## The line

> With my last $100 I'd take my mother out for a proper dinner: she fed me when I had nothing, and I want her to taste the payoff first.

134 characters, one line, no trailing newline.

## Why this line, against the judge brief (most important first)

1. **Says exactly what the last $100 is spent on and why.** A proper
   dinner for the entrant's mother, because she fed him when he had
   nothing. Spend + reason in one breath, no hedging.
2. **Concrete buy, amount and moment, not a vague intention.** "A proper
   dinner" is a real thing you can picture being served; "taste the
   payoff first" is a moment. It never says "invest in myself", "save
   up" or "spend wisely" — the vague lines the brief says lose.
3. **Lands for a wide audience, plain words, one read.** Mother, dinner,
   nothing, payoff. No jargon, no in-jokes, no crypto, no hustle slang.
   A stranger anywhere in the world gets it instantly.
4. **A turn that sticks after the read.** "She fed me when I had
   nothing" is the confession; "taste the payoff first" flips who the
   $100 is really for — it is not spent on the entrant at all. That
   reversal is the part someone repeats to someone else.
5. **Nothing wasted.** Every clause does work: the amount frames the
   stakes, the dinner is the buy, the colon delivers the reason, the
   payoff line is the ending people remember. 134 of 280 characters —
   length for its own sake does not count, so the line stops where the
   idea stops.

## Lines considered and rejected

- *"I'd buy a second-hand bicycle, because a bike turns a two-hour walk
  to work into twenty minutes."* Concrete and clever, but the turn is a
  practicality, not a feeling — it informs, it does not stick.
- *"Rice, eggs and cooking oil for a month, plus phone credit to keep
  applying for jobs."* Honest and concrete, but it reads like a shopping
  list; no turn, nothing to repeat.
- *"I'd spend it on a week of groceries, a haircut and a bus pass, then
  walk into every interview looking like someone who still has options."*
  Good ending, but three buys dilute the one concrete thing the brief
  rewards most.
- *"I'd invest it in myself."* Exactly the vague intention the brief
  says loses. Never a contender.

## The program

`main.ts` (Node 22, stdlib only) writes the line byte for byte to
`/output/entry.txt` (`MAKEFUN_OUTPUT_DIR` overrides the directory for
local testing). Deterministic: no input, no network, no randomness, no
secrets. Two runs produce identical bytes. Gate check: 134 characters,
inside the sealed scorer's 1–280 window.
