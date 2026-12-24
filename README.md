<div align="center">

<a href="https://raz1999.github.io/cyber_ed/"><img src="public/social-preview.png" alt="Digital Shield: real or scam? A short Hebrew game that teaches people to spot online scams" width="720"></a>

# Digital Shield · מגן דיגיטלי

**A short, friendly Hebrew game that teaches older adults to spot scams before they happen.**

### [▶ Play now](https://raz1999.github.io/cyber_ed/) &nbsp;·&nbsp; [קראו בעברית](README.he.md)

[![Test and deploy](https://github.com/raz1999/cyber_ed/actions/workflows/deploy.yml/badge.svg)](https://github.com/raz1999/cyber_ed/actions/workflows/deploy.yml)

</div>

Many people use a smartphone every day without ever being told the unwritten rules that protect them: a bank never needs the code it sent you, a rushed message is a warning in itself, and it is always fine to hang up. This game teaches those rules through practice, in a place where mistakes cost nothing.

<div align="center">
<img src="docs/images/home.png" alt="Home screen with the daily practice and topics" width="24%">
<img src="docs/images/spot.png" alt="Find every warning sign in a message" width="24%">
<img src="docs/images/dialog.png" alt="A conversation with the fox, disguised as a bank clerk" width="24%">
<img src="docs/images/summary.png" alt="Stars, and more lights in the neighbourhood" width="24%">
</div>

## What's inside

- **A detective story.** A sly fox roams the neighbourhood in disguise: postman, bank clerk, seller, friend. Every case solved lights up another window in town.
- **40 cases in 4 topics:** messages and email, phone calls, online shopping, and family and money.
- **Three stages per topic**, from warm-up to a conversation with the fox himself, with stars to earn.
- **Realistic screens:** messages, chats, emails, posts and calls look the way they do on a phone, and players tap inside them.
- **Five kinds of puzzles:** find every warning sign, real or scam, what would you do, sort the cards, and the showdown.
- **Genuine messages too.** The goal is good judgement, not suspicion of everything.
- **Daily case** of five mixed puzzles, with a streak and ranks. Missed ones come back until they are easy.
- **Six golden rules**, and a **"something just happened" page** with steps and Israeli hotlines.

## Designed for its audience

| Need | What the game does |
|---|---|
| Eyesight | Text starts at 17–20px, with two larger sizes. Text contrast is held to 6:1 by a test. |
| Colour perception | Every colour is paired with an icon and words. |
| Precision | Large buttons, at least 56px tall. No dragging or special gestures. |
| Pace | No timers. Rushing people is what scammers do. |
| Hearing or reading | Questions can be read aloud on devices with a Hebrew voice. |
| Assistive technology | Keyboard control, focus management, labelled controls and reduced-motion support. |
| Privacy | No sign-up, no analytics, no server. Progress stays on the device. |

## Development

Built with Expo, React Native for Web and TypeScript.

```bash
npm install
npm run web        # run in the browser
npm test           # logic, content and contrast tests
npm run typecheck
npm run build      # production build in dist/
npm run preview    # the same, packed into one file (dist/preview.html) to try anywhere
```

| Path | Contents |
|---|---|
| `src/data/` | Scenarios (JSON), topics and golden rules |
| `src/game/` | Rounds, points, ranks and streaks: pure functions |
| `src/questions/` | One component per question type |
| `src/screens/`, `src/components/` | Interface |
| `src/store/` | Saved progress |
| `docs/` | [Content guide](docs/content-guide.md) · [Roadmap](docs/roadmap.md) · [early design documents](docs/archive) |

Pushes to `main` are tested and then published to GitHub Pages.

## Contributing

Seen a scam worth teaching? [Suggest a scenario](https://github.com/raz1999/cyber_ed/issues/new?template=new-scam.yml), or add one yourself with the [content guide](docs/content-guide.md). No code needed.

> Brand names appear only to illustrate common impersonation scams. This project is not affiliated with any of them, and it does not replace advice from your bank or the police.
