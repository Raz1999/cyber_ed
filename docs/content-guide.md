# Content guide: adding a scenario

Scenarios live in `src/data/scenarios/`, one JSON file per chapter. Adding one needs no code.
Run `npm test` afterwards: `__tests__/content.test.ts` checks every scenario.

## Question types

| `type` | The player | Mistakes |
|---|---|---|
| `spot` | finds **every** warning sign in a message (2 to 4) | ends after 3 |
| `verdict` | decides: genuine or scam | none |
| `choice` | picks the safest of three reactions | ends after 2 |
| `sort` | sorts six cards, one by one, into two groups | up to 2 still count as solved |
| `dialog` | talks with the fox; every good reply exposes a tactic | up to 2 still count as solved |

Each chapter has three stages, set by `stage`: 1 warm-up, 2 investigation, 3 showdown.
A stage holds 3 to 5 scenarios, and stage 3 ends with a `dialog`.

```jsonc
{
  "id": "toll-debt",            // unique; never change it, saved progress depends on it
  "stage": 2,                   // 1 | 2 | 3
  "type": "verdict",
  "title": "חוב על כביש אגרה",   // neutral: it must not give the answer away
  "rule": "stop",               // stop | code | callback | link | pay | ask
  "context": "…",               // optional: what the player already knows
  "message": {
    "channel": "sms",           // sms | whatsapp | email | web | social | sign | call
    "sender": "+44 7700 900142",
    "senderFlag": "…",          // optional: why the sender is suspicious
    "parts": [
      { "text": "קיים חוב של 27.40 ₪." },
      { "text": "יש לשלם היום.", "flag": "לחץ זמן…" }   // flag = a warning sign, and why
    ]
  },
  "isScam": true,
  "explanation": "…",
  "tip": "…"
}
```

- `spot` has no `explanation`. It needs `hint`, shown after tapping a harmless part.
- `choice` needs `situation` (one line of background; put what was said in an optional `message`), `task` and three `options` with `text`, `isCorrect`, `feedback`.
- `sort` needs `task`, `yes` and `no` (the two buttons) and six `items` with `text`, `answer`, `why`.
- `dialog` needs `channel`, `caller`, `intro`, `ending` and `steps`: `says`, `tactic` and three `options`.

Messages are drawn as a phone screen by `src/components/Simulation.tsx`: addresses become links, and a part ending in `.zip` becomes an attachment.

## Writing rules

1. **Plural address** (״לחצו״, ״אתם״). It includes everyone.
2. **Never blame.** Explain why the trick works. Falling for it is human.
3. **Short sentences, no jargon.** Not "phishing": say what happens.
4. **Teach a check, not a fact.** "Call the number on your card" lasts; "the bank never sends SMS" does not.
5. **Keep genuine messages in the mix.** Each chapter needs at least one. The goal is judgement, not fear.
6. **No stereotypes.** An accent or a foreign name is not a warning sign.
7. **No real people, no real phone numbers.**
8. In JSON use the Hebrew quote ״ rather than ".
