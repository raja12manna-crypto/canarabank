# ai1 Redesign — Independent UX Case Study

**An independent redesign concept for Canara Bank's ai1 super app.**
Not an official Canara Bank or ai1 product — this is a personal UX case study, originally undertaken as an M.Des Experience Design study, presented here with a full design system and a working interactive prototype.

> Every page in this site carries a visible disclaimer identifying it as an independent concept, not an official bank property. Colors, typography, and UI patterns are inspired by the real product for case-study accuracy; no official brand assets are reproduced beyond the factual case-study cover.

---

## What's inside

```
├── index.html            # Premium landing page — the "launch" framing
├── case-study.html       # Full case study: audit, process, design system, outcomes
├── README.md
├── assets/
│   ├── style.css         # Shared site design tokens + components
│   ├── app.css           # Prototype-specific phone-frame UI system
│   ├── script.js         # Scroll reveal
│   ├── app.js            # Prototype interactions (keypad, toast)
│   └── img/cover.png     # Real case-study cover
└── app/                  # Interactive prototype (5 screens)
    ├── login.html         # MPIN entry
    ├── home.html           # Dashboard — balance, quick actions, recent activity
    ├── send.html           # Choose recipient + amount
    ├── confirm.html        # Review + PIN authorization
    └── success.html        # Transaction confirmation
```

## The real research behind this

This case study is grounded in an actual UI audit of the existing app, including:
- **11 documented usability findings** — from login cognitive overload to a measured 1.37:1 color contrast ratio (well below the 4.5:1 accessibility minimum)
- **A rebuilt design system** — real tokens: primary navy `#273298` and gold `#FFB600`, secondary palette, Lato typeface (replacing the app's previous Arial), and a defined corner-radius scale
- **28+ redesigned screens**, from onboarding through money transfer

## Design system quick reference

| Token | Value |
|---|---|
| Primary navy | `#273298` |
| Primary gold | `#FFB600` |
| Success | `#098D45` |
| Info | `#49B2DC` |
| Alert | `#B3253F` |
| Typeface | Lato (300–900) |

## Try the flow (30 seconds)

1. Open `app/login.html` — enter any 4 digits on the keypad
2. Land on the dashboard, tap **Send**
3. Pick a recipient, confirm the amount, tap **Continue**
4. Enter any 4-digit PIN to authorize
5. See the success screen

---

## Deploy on GitHub Pages

1. Create a new repository, push this folder's **contents** to `main` (so `index.html` sits at the repo root — not nested inside another folder)
2. Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)`** → Save
3. Live at `https://<username>.github.io/<repo-name>/` within a minute or two

All paths are relative, so the site works at any URL or subfolder.

---

*An independent case study &amp; concept · not affiliated with Canara Bank · 2026*
