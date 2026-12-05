# Sound, Word, Story — Website (Phase 1)

**The foundations stay. The learning evolves.**

Public website and educator workspace prototype for Sound, Word, Story (SWS) — an adaptable literacy ecosystem for meaningful foundational reading instruction.

- **Live site:** https://hammer808-cyber.github.io/sound-word-story/
- **Design authority:** Design and Scopes v5 (December 2026) — the primary authority. Master Logo Kit v1.0. Presentation / Profile Comparison / Typography / Geometric Standards v1.0 (proposed). One system, three stages. Sound and Word stay together on one page type; Story is its own page type.
- **Status:** In development — pre-pilot. SWS is being prepared for educator and classroom validation. It is not empirically validated, commercially established, widely adopted, or proven to improve outcomes.

## What is here (Phase 1)

Plain static site — HTML, CSS, and JavaScript, no framework, no build step, no tracking, no backend. Deployed via GitHub Pages.

| Page | What it is |
|---|---|
| `index.html` | Homepage — all 9 sections: hero with interactive Teach Card demo (-ang bang / -ing sing), the problem, Sound → Word → Story demo with the real 47-word fluency passage, four presentation profiles over the real 10-word Tap and Read, built for educators, ecosystem overview, beyond the screen, development status, final CTA |
| `approach.html` | Editorial philosophy page |
| `system.html` | Learning System — interactive 8-level pathway (Scope → Unit → Step → Cycle → Week → Session → Slot → Measure / Decision), the thirteen-slot weekly system, four-week cycles A–D, mastery rules / Gate G3, the four tracking records, Year 1 scope (Units 1–14) and Pre-Reader scope |
| `profiles.html` | Presentation Profiles — the real 10-word Tap and Read in all four profiles (treatments from the approved comparison), accessibility controls that change the preview, side-by-side comparison. Profile names are proposed, not final. |
| `resources.html` | SWS Library — the 14 student pages + 3 teacher pages of the sample week, searchable/filterable, preview + print |
| `studio.html` | SWS Studio — educator workspace prototype: config panel + live preview of all thirteen slots of the reference week, session filter, browser-local saved configs |
| `measure.html` | SWS Measure — Friday Measure and Gate G3 calculators (cold words /10, cold passage WCPM + accuracy, dictation /8, comprehension /2, sentence repair), fluency targets and norms, the four tracking records |
| `lab.html` | SWS Lab — honest roadmap, milestones, validation preparation, revision history, research grounding from v5 |
| `community.html` | Educator Community — how to take part in development |
| `about.html` | About SWS — mission, principles, the real brand (logo kit, brand board, four shapes, the bridge), the 24-icon starter library, honest status |
| `contact.html` | Contact — clearly labeled non-submitting demonstration form |
| `printable/` | Printable sample resources — the 14 student pages of Sample Week Y1-U07-ST1-CY-A (Teach Card through Brain Break) — print or save as PDF from the browser. Print controls are prototype; physical print and learner testing are outstanding. |

## Sources (the only authorities for content)

- Design and Scopes v5 (December 4, 2026) — system design, weekly/monthly systems, scope and sequence, mastery rules, build rules.
- Sample Week SWS-Y1-U07-ST1-CY-A v3 — the only curriculum content on this site: five sessions, thirteen slots, and its words and sentences.
- Presentation / Profile Comparison / Typography / Geometric Standards v1.0 — proposed presentation, type, and geometry layers.
- Master Logo Kit v1.0 (`assets/img/logo-kit.png`, with the nine lockups cropped in `assets/img/logo-*.png`) and the brand identity board.

## Design tokens (binding)

- Paper Cream `#FFF8E7` — page background, always
- Ink Black `#111111` — all text, all outlines (2.5px)
- Target Yellow `#FFD93D` — target word/sound only
- Consonant Blue `#4D96FF` — consonants, always with a square
- Vowel Pink `#FF6B9D` — vowels, always with a circle
- Go Green `#2FBF71` — finished/success checks only
- Fonts: Archivo Black (headlines), Lexend (body/UI), Atkinson Hyperlegible (graphemes/sound blocks) — loaded from Google Fonts; no font binaries are distributed.

Shapes keep their jobs everywhere: blue square = consonant, pink circle = vowel, yellow triangle = tricky part, white bar = taught chunk, yellow highlight = target word only. Sound blocks are 56 px; student text is 18 pt or larger. The legend is a compact 2×2 block, only where sound shapes appear.

## Content rules for this repo

- Demo content uses **only** the sample week (Year 1 → Unit 7 → Step 1 → Cycle A) and its words and sentences: Tap and Read — bang, sang, hang, ring, sing, king, ran, had, tap, Dan; sort bank adds rang, wing, map; encoding answers add fang. No other phonics content, word lists, or curriculum units exist here yet.
- Chunks (-ang, -ing, -an) are one bar, never split into letters. Words are built onset + chunk (b + ang = bang).
- No testimonials, research findings, partnerships, student data, endorsements, or usage statistics are presented anywhere — none have been established.
- Every tool is labeled prototype or demonstration. SWS Measure collects no identifiable student information and makes no diagnostic claims. Print controls are prototype.
- Profile names (Discover / Explore / Connect / Apply) are proposed, not final. The Geometric Kit v1.0 and Supporting Asset Kit v1.0 are proposed — review with educators and learners before locking.
- The contact form is a non-submitting demonstration. There is no public email address yet and no messages are collected.

## Development

No build step. Edit files directly and push to `master`; GitHub Pages serves the site.

```bash
git add <files>
git commit -m "..."
git push origin master
```

To check a page locally, serve the directory (e.g. `python3 -m http.server`) — do not rely on `file://` for anything that loads relative assets.

## License

All content © Sound, Word, Story. Resources marked as public samples are free to preview and print for educational use.
