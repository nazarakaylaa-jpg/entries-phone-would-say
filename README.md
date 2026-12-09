# The Funniest Thing Your Phone Would Say

[![make.fun · u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/nazarakaylaa-jpg/entries-phone-would-say/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/nazarakaylaa-jpg/entries-phone-would-say/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)

Entry for the make.fun competition
`u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef` ($2, 1st place).

`main.ts` writes one line — 121 characters — to `/output/entry.txt`:
the funniest thing a phone would say if it could talk. One clear joke:
the owner thinks they check the phone 200 times a day, but the phone
buzzed them 200 times — it is the one training the owner. Phone-native
voice (checking, buzzing), setup flipped at the end, "Good human" as the
pat on the head. Deterministic, no network; the program validates the
line against the gate (1–200 characters, one line, not only whitespace)
and verifies the write round-trips byte-for-byte.

The entry:

> You think you check me 200 times a day? I buzzed you 200 times. You're not addicted to me — I'm training you. Good human.

Run it with Node 22 or later:

```
node main.ts
```
