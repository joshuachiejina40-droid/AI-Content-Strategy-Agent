# Repo Catalogue — AI Content Strategy Agent

> Single source of truth for this repo, the product catalogue, and the
> storytelling content plan. Future conversations about video scripts,
> product promos, and viral storytelling should start from this file.

Last updated: 2026-12-04 · Branch: `arena/685ec4d2-ai-content-strategy-agent`

---

## 1. Repository inventory

| Path | What it is |
|---|---|
| `index.html` | App shell — sidebar nav, dashboard, AI chat panel. No build step. |
| `main.js` | All app logic — persona engine, view renderer, AI chat routing, `localStorage` persistence. |
| `style.css` | Design system — glassmorphism, HSL accent palette, layout. |
| `assets/hero.png` | Welcome-banner background image. |
| `netlify.toml` | Netlify deploy config — publish `.` , SPA redirect to `/index.html`. |
| `README.md` | Project overview, architecture, persona docs. |
| `Repo-catalogue.md` | **This file** — repo + product + script catalogue. |
| `repo-archive.md` | Content & Writing Reference Catalog — 5 external GitHub repos for content strategy, copywriting, Instagram growth, avoiding AI-sounding writing, and NotebookLM research workflows. Added on `main` (commit `e8db3e2`, 2026-12-04) and brought into this branch. See §3.4. |
| `STORYTELLING-PLAYBOOK.md` | Distilled viral storytelling formula (from transcript analysis). Reuse for every future script. |
| `scripts/personal-branding-invisible-expert-2m45.md` | 2:45 product-promo script — "The Invisible Expert" (Maya, analyst). |
| `scripts/engineer-customer-value-satisfaction-2m45.md` | **Latest 2:45 script (V6)** — "The Slide With Every Name Except His" (Daniel, engineer · Customer Value and Satisfaction, **416 words** — exact same word length as Maya V3). Plain, jargon-free original story naturally blending P-001 in. |
| `scripts/README.md` | How scripts are structured, timed, and delivered. |

**Stack:** Vanilla HTML/CSS/JS (ES6+), zero dependencies, no build step.
**Personas:** Blogger (Niche Alpha) · Brand (Authority) · Pinterest Marketer.
**Live demo:** https://ai-content-strategy-agent.netlify.app

> Note on referenced files: `transcript.txt`, `transcript (1).txt` …
> `transcript (4).txt` were referenced in chat but are **not present in
> this repo checkout**. Their content was analysed from the chat paste
> and distilled into `STORYTELLING-PLAYBOOK.md`. If you have the
> original files, drop them into `scripts/source-transcripts/` and
> they will be catalogued here.
>
> `repo-archive.md` **was found on `main`** (commit `e8db3e2`
> "Create content and writing reference catalog", 2026-12-04) after
> a fresh `git fetch origin` — it had not been in the earlier checkout
> because this branch was cut from `6b9c3c1`, before that commit.
> It has now been brought into this branch unchanged. See §3.4.

---

## 2. Product catalogue

### P-001 — Personal Branding for the Invisible Expert

| Field | Value |
|---|---|
| **Title** | Personal Branding for the Invisible Expert |
| **Subtitle** | Strategies for subject matter experts to build a brand without viral social media tactics |
| **Audience** | Engineers, analysts, and quiet high-performers — subject matter experts who are great at the work but invisible to decision-makers |
| **Difficulty** | Easy |
| **Interest** | Medium |
| **Competition** | Low |
| **Core promise** | Build a personal brand from the work you already do — no daily posting, no trend-chasing, no performing for strangers. |
| **Method (as dramatised in the script)** | 1) One clear sentence: what you help people do. 2) Three project stories: problem → what you did → what changed. 3) One low-effort channel habit: e.g. LinkedIn profile + team meeting + one useful lesson a month. |
| **CTA** | Link in bio / video description (spoken in final beat + pinned comment + description). No direct product link added, per user request. |
| **Compliance note** | "Maya" and "Daniel" are illustrative scenarios, not verified testimonials. Keep the disclaimer in production notes / description, not in the spoken hook. |

**Why this product fits the viral-story format:** the audience's pain
("I'm essential but overlooked") is a perfect everyday-threat hook, the
method is a simple 3-step "rule set" the viewer can grasp in one hearing,
and the payoff (being known before you enter the room) is a visual,
shareable final image — exactly the mechanics of the horror transcripts,
translated to career stakes.

---

## 3. Script catalogue

### 3.1 Source viral transcripts (analysed, not in repo)

| File (as referenced) | Role in analysis |
|---|---|
| `transcript.txt`, `transcript (1).txt` … `transcript (4).txt` | Horror / creepypasta-style viral scripts. Shared formula distilled in `STORYTELLING-PLAYBOOK.md`: instant-danger hook, simple rules, ordinary details, someone to protect, repeated-detail payoff, twist, image/line ending. |

### 3.2 Horror scripts created from that formula (2:45 each, 11 × 15s beats)

| # | Title | Premise in one line |
|---|---|---|
| H-001 | The Window Across the Street | Every house has a second front door that knocks at 9pm; opening it costs someone you love. |
| H-002 | The Boy in the Photograph | Every newborn is photographed with the same boy; by 18, one of them will be dead. |

Full text lives in the prior chat history. Premises + formula are
preserved in `STORYTELLING-PLAYBOOK.md` §6 so they can be regenerated
on request.

### 3.3 Product-promo scripts — Personal Branding for the Invisible Expert

| Version | Length | Status |
|---|---|---|
| V1 — "The Invisible Expert" (Maya) | 2:00 (8 × 15s) | Superseded — no product mention, no CTA. |
| V2 — Maya + CTA | 2:00 (8 × 15s) | Superseded — product + bio/description CTA added to final beat. |
| V3 — Maya, analyst | 2:45 (11 × 15s, 416 words) | Reference script. File: `scripts/personal-branding-invisible-expert-2m45.md`. Product enters at 1:15 as the turning point; beats 1:30–2:30 show exactly how it produced the outcome (invitation, reputation before entry, leadership role); final beat is payoff + CTA. |
| V4 — Daniel, engineer (initial draft) | 2:45 (11 × 15s, 413 words) | Superseded — mirrored Maya V3's plot too closely. |
| V5 — Daniel ("Minor Bug Fixes") | 2:45 (11 × 15s, 410 words) | Superseded — too much SaaS/engineering jargon. |
| **V6 — Daniel, engineer · Customer Value and Satisfaction ("The Slide With Every Name Except His")** | **2:45 (11 × 15s, 416 words)** | **Latest script.** File: `scripts/engineer-customer-value-satisfaction-2m45.md`. Exact same 416-word length as Maya V3, 100% original plain-English story: Daniel's fixes lift customer satisfaction all year yet his name is missing from the end-of-year celebration slide → *Personal Branding for the Invisible Expert* enters naturally (*"Sharing what helps people isn't bragging"*) → writes down what frustrated customers, what he made simpler, and how their day improved → shares one short note every two weeks → head of product stops by his desk after a big client stays because of his fix → leads the new customer value team and presents the satisfaction slide at the next company meeting. |

**All future product-promo scripts must:** match the target runtime in
15-second beats, keep the product as a mid-story turning point (not an
ad break), show the causal chain from product → action → outcome, and
end on a visual payoff line + bio/description CTA.

### 3.4 External reference catalog (`repo-archive.md`, from `main`)

Content & Writing Reference Catalog — 5 GitHub repos brought in from
`main` (commit `e8db3e2`) and inspected directly. Use these skills as
inputs on every future script and production pack.

| Repo | Key skills / modules inside repo | How we apply it in this series |
|---|---|---|
| [vyralcontent/content-skills](https://github.com/vyralcontent/content-skills) | `viral-short-form`, `viral-hooks` (`three-layer-hook.md`), `viral-captions-and-ctas`, `viral-instagram-reels` (`sends-playbook.md`), `viral-tiktok-content`, `viral-youtube-shorts`, `viral-short-form-ideas` | **3-layer hook** (visual + verbal + burned-in text in first 1–2s for ~85% muted views); optimize for **saves & sends** over views/likes; **caption = SEO**; **one ask per video**; **no engagement bait** ("comment YES", "like for part 2"); **6+ diverse hook variants** per script. |
| [ericosiu/ai-marketing-skills](https://github.com/ericosiu/ai-marketing-skills) | `seo-ops`, `content-eval`, `content-ops`, `conversion-ops`, `autoresearch`, `x-longform-post` (24-pattern slop detector), `social-post-carousel`, `podcast-ops` | Topic/keyword validation (Easy / Med interest / Low competition), expert-panel scoring before publish, conversion-focused beat-6→11 causal chain, variant evolution (`autoresearch`), and slop check. |
| [sergebulaev/instagram-skills](https://github.com/sergebulaev/instagram-skills) | `hook-formulas.md` (`IG1–IG10` 2026 edition), `algorithm-heuristics.md`, `voice-rules.md`, `hashtag-strategy.md` | **<125-char caption hook** before the "more" fold; Reel pattern-interrupt (`IG9`) & teardown (`IG10`) shapes; Sends-Per-Reach + Saves targeting; **cap em-dashes at ~1 per 100 words** so copy doesn't read as AI. |
| [conorbronsdon/avoid-ai-writing](https://github.com/conorbronsdon/avoid-ai-writing) | `SKILL.md` (`detect`, `structure`, `voice` modes; word tiers & pattern catalog) | Final audit pass on spoken beats + captions: strip throat-clearing, vague abstractions, and em-dash glue; keep concrete nouns, specific numbers ("six years", "ten minutes", "twelve likes"), and source fidelity. |
| [joeseesun/qiaomu-anything-to-notebooklm](https://github.com/joeseesun/qiaomu-anything-to-notebooklm) | Multi-source ingestion (YouTube, web, podcasts, PDFs, Office docs, Markdown) → NotebookLM workflows | Research & transcript ingestion pipeline when new raw transcripts, articles, or product docs are added for future scripts. |

---

## 4. Storytelling content plan (context for next conversations)

Every new script in this series follows the same plan:

1. **Pick the product** from §2 (currently P-001 only).
2. **Pick a protagonist** the target audience can see themselves in
   (Maya the analyst — V3; Daniel the engineer, Customer Value and
   Satisfaction — V4; next: a quiet senior IC, etc.).
3. **Apply the 11-beat template** in `STORYTELLING-PLAYBOOK.md` §4.
4. **Embed the product** at beat 6 (turning point) and prove it in
   beats 7–10. Never front-load the pitch.
5. **End** on a payoff image + one-line CTA (beat 11).
6. **Ship the production pack:** timed script, on-screen text,
   caption/description (CTA = link in bio / video description only —
   no direct product link, per user request), pinned comment,
   hook variants, thumbnail text. (See V4 file for the template.)
7. **Save** the script under `scripts/` and add a row to §3.3 above.

**Open items for the user:**
- [x] Product link: user confirmed — leave as link in bio / video description only, do not add a direct link.
- [x] Next protagonist: engineer (Daniel) around Customer Value and Satisfaction — done as V4.
- [x] `repo-archive.md`: found on `main` (commit `e8db3e2`) and brought into this branch — catalogued in §3.4.
- [ ] Drop original `transcript*.txt` files into `scripts/source-transcripts/` if available (still not in repo as of 2026-12-04).
