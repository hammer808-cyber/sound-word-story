# Sound, Word, Story — Website (Phase 1)

**The foundations stay. The learning evolves.**

Public website and educator workspace prototype for Sound, Word, Story (SWS) — an adaptable literacy ecosystem for meaningful foundational reading instruction.

- **Live site:** https://hammer808-cyber.github.io/sound-word-story/
- **Design System:** v1.1 (locked). One system, three stages. Sound and Word stay together on one page type; Story is its own page type.
- **Status:** In development — pre-pilot. SWS is being prepared for educator and classroom validation. It is not empirically validated, commercially established, widely adopted, or proven to improve outcomes.

## What is here (Phase 1)

Plain static site — HTML, CSS, and JavaScript, no framework, no build step, no tracking, no backend. Deployed via GitHub Pages.

| Page | What it is |
|---|---|
| `index.html` | Homepage — all 9 sections: hero with interactive word-builder demo, the problem, Sound → Word → Story demo, four presentation profiles, built for educators, ecosystem overview, beyond the screen, development status, final CTA |
| `approach.html` | Editorial philosophy page |
| `system.html` | Learning System — interactive 8-level pathway diagram, reference placement Year 1 → Unit 7 → Step 1 → Cycle A, five-session structure |
| `profiles.html` | Presentation Profiles — profile switcher, accessibility controls that change the preview, side-by-side comparison |
| `resources.html` | SWS Library — searchable/filterable sample resources, preview + print |
| `studio.html` | SWS Studio — educator workspace prototype: config panel + 7 live preview components, browser-local saved configs |
| `measure.html` | SWS Measure — assessment decision-support prototype with working calculators (accuracy, CWPM, dictation rubric, comprehension) |
| `lab.html` | SWS Lab — honest roadmap, milestones, validation preparation, revision history |
| `community.html` | Educator Community — how to take part in development |
| `about.html` | About SWS — mission, principles, honest status |
| `contact.html` | Contact — clearly labeled non-submitting demonstration form |
| `printable/` | Printable sample resources (Sound & Word pages, Story page, sound cards, teach card) — print or save as PDF from the browser |

## Design tokens (binding, from Design System v1.1)

- Paper Cream `#FFF8E7` — page background, always
- Ink Black `#111111` — all text, all outlines (2.5px)
- Target Yellow `#FFD93D` — target word/sound only
- Consonant Blue `#4D96FF` — consonants, always with a square
- Vowel Pink `#FF6B9D` — vowels, always with a circle
- Go Green `#2FBF71` — finished/success checks only
- Fonts: Archivo Black (headlines), Lexend (body/UI), Atkinson Hyperlegible (graphemes/sound blocks)

Shapes keep their jobs everywhere: blue square = consonant, pink circle = vowel, yellow triangle = tricky part, white bar = taught chunk, yellow highlight = target word only.

## Content rules for this repo

- Demo content uses **only** the reference placement (Year 1 → Unit 7 → Step 1 → Cycle A) and the **-ang / -ing** patterns (ring, sing, king, wing, sang, bang, rang, hang). No other phonics content, word lists, or curriculum units exist here yet.
- No testimonials, research findings, partnerships, student data, endorsements, or usage statistics are presented anywhere — none have been established.
- Every tool is labeled prototype or demonstration. SWS Measure collects no identifiable student information and makes no diagnostic claims.
- The contact form is a non-submitting demonstration. There is no public email address yet and no messages are collected.

## Development

No build step. Edit files directly and push to `main`; GitHub Pages serves the site.

```bash
git add <files>
git commit -m "..."
git push origin main
```

To check a page locally, serve the directory (e.g. `python3 -m http.server`) — do not rely on `file://` for anything that loads relative assets.

## License

All content © Sound, Word, Story. Resources marked as public samples are free to preview and print for educational use.
