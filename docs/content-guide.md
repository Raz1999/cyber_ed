# Content guide: adding a scenario

Scenarios live in `src/data/scenarios/`, one JSON file per chapter. Adding one needs no code.
Run `npm test` afterwards: `__tests__/content.test.ts` checks every scenario.

## Question types

| `type` | The player | Attempts |
|---|---|---|
| `spot` | taps the part of a message that gives the scam away | 2 |
| `verdict` | decides: genuine or scam | 1 |
| `choice` | picks the safest of three reactions | 2 |

```jsonc
{
  "id": "toll-debt",            // unique; never change it, saved progress depends on it
  "type": "verdict",
  "title": "חוב על כביש אגרה",   // neutral: it must not give the answer away
  "rule": "stop",               // stop | code | callback | link | pay | ask
  "context": "…",               // optional: what the player already knows
  "message": {
    "channel": "sms",           // sms | whatsapp | email | web | social | call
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

- `spot` also needs `task`, and `missed` (a hint shown after tapping a harmless part).
- `choice` needs `situation`, `task` and three `options` with `text`, `isCorrect`, `feedback`.

## Writing rules

1. **Plural address** (״לחצו״, ״אתם״). It includes everyone.
2. **Never blame.** Explain why the trick works. Falling for it is human.
3. **Short sentences, no jargon.** Not "phishing": say what happens.
4. **Teach a check, not a fact.** "Call the number on your card" lasts; "the bank never sends SMS" does not.
5. **Keep genuine messages in the mix.** Each chapter needs at least one. The goal is judgement, not fear.
6. **No stereotypes.** An accent or a foreign name is not a warning sign.
7. **No real people, no real phone numbers.**
8. In JSON use the Hebrew quote ״ rather than ".
