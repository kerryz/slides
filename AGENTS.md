# AGENTS.md

## Purpose

This repo contains PowerPoint-like HTML presentations for **Digital Edge (DE)**.

Digital Edge is the presenting company. The other top-level presentation folders are for specific clients or prospects. Each such folder is a mostly self-contained deck built with plain HTML, handwritten CSS, generated Tailwind CSS, shared brand assets, and a small amount of shared JavaScript.

## Digital Edge Background

Use this when writing or updating the standard “About us” slide:

- **Grundades:** Stockholm 2017
- **Ingenjörer från KTH:** specialister på AI, machine learning, systemutveckling och integrationer
- **Mission:** digitalisera svenska tillverkningsföretag – fokus på produktionsplanering, inventering, automation och papperslös produktion
- **Global erfarenhet:** lösningar i fabriker från Sverige till Polen, Kina och USA
- **Förtroende från branschen:** exempel på kunder vi har haft förmånen att arbeta med

## Repo Structure

Typical top-level structure:

```text
.
├── AGENTS.md
├── README.md
├── presentationmode.js
├── pagenumber.js
├── img/
│   ├── DE_black.svg
│   ├── DE_white.svg
│   ├── surfacepoints.svg
│   └── customers/
├── digitaledge.se/
├── demex.se/
├── scanbox.se/
└── lindemaskiner.se/
```

### Shared files at repo root

- `presentationmode.js`: shared slideshow behavior
- `pagenumber.js`: shared page number injection
- `img/`: shared DE logos, shared decorative assets, shared customer logos
- `README.md`: general notes about the presentation system

### Per-presentation folder structure

Each presentation folder typically contains:

- `index.html`: the main deck
- `style.css`: handwritten presentation styles and reusable slide components
- `index.css`: Tailwind entrypoint with theme variables
- `tailwind.css`: generated Tailwind output, linked from `index.html`
- `notes.md`: outline, rough draft, or source notes for the deck
- `README.md`: deck-specific notes if needed
- `img/`: deck-local screenshots and images
- `delflow/`: embedded demo pages and exported screenshots when the deck uses them

`digitaledge.se/` is Digital Edge’s own deck. The other folders are prospect/client-specific decks.

## How New Presentations Should Be Built

Treat each new presentation folder as a standalone website that reuses the repo’s shared conventions.

### Every new presentation should include

In `<head>`:

```html
<link rel="stylesheet" href="style.css">
<link rel="stylesheet" href="tailwind.css">
<link rel="stylesheet" href="https://use.typekit.net/poa6lwb.css">
<link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" rel="stylesheet">
<script type="module" src="../presentationmode.js"></script>
<script src="../pagenumber.js"></script>
```

Near the top of `<body>`:

```html
<div id="presentation-controls">
	<button id="play-button"><i class="fas fa-play"></i></button>
</div>
```

### What the shared scripts do

- `presentationmode.js`
  - Finds all `.slide-container` sections
  - Shows the floating play button on mouse movement
  - Enters presentation mode when the play button is pressed
  - Shows one slide at a time in presentation mode
  - Uses `ArrowRight` / `ArrowLeft` to navigate
  - Uses `Escape` to exit
- `pagenumber.js`
  - Appends a page number to every `.slide-container`
  - Automatically switches the number color to white on title and chapter slides

Both scripts should be included in every new presentation unless there is a very specific reason not to.

## Tailwind Usage

Tailwind is used as a supplement, not as the primary design system.

- `style.css` contains the main reusable slide primitives
- `style.css` also defines the shared theme colors in `:root`
- `tailwind.css` is generated from `index.css`
- `index.css` mainly defines the theme variables used by Tailwind
- Use Tailwind utilities for layout tweaks, spacing, grids, and one-off adjustments
- Prefer using the existing theme colors from `style.css`, such as `var(--color-purple)`, `var(--color-red)`, `var(--color-teal)`, and the other `--color-*` variables
- Reuse `style.css` classes first before inventing many custom utility combinations
- Do not hand-edit `tailwind.css`

Generate or rebuild Tailwind with:

```bash
tailwindcss -i <presentation>/index.css -w -o <presentation>/tailwind.css
```

Example:

```bash
tailwindcss -i lindemaskiner.se/index.css -w -o lindemaskiner.se/tailwind.css
```

## Slide Types

A presentation HTML file usually contains:

- a **title slide**
- an **about us slide**
- one or more **chapter slides**
- normal **content slides**
- optional **demo slides** with screenshots or iframes
- optional **summary / discussion slide**

Each slide should be its own:

```html
<section class="slide-container">...</section>
```

Every slide should also have a short HTML comment immediately before it so a human can scan the file quickly. Example:

```html
<!----------------------------------------------------------------------------->
<!-- Chapter: OmniView -->
<!----------------------------------------------------------------------------->
<section class="slide-container">
```

Keep the comments human-readable and brief.

## Reusable `style.css` Components

These are the main reusable building blocks present in the deck CSS files:

### Layout primitives

- `.slide-container`: one 1280x720 slide
- `.header`: top header area for normal content slides
- `.content-container`: main content area below the header
- `.content-text`: main text column
- `.content-visual`: optional right-side visual column

### Special slide wrappers

- `.title-container`: full-slide title page
- `.chapter-container`: full-slide chapter page
- `.title-lines`: stacked large lines on title/chapter slides

### Grouping helpers

- `.group-column`: vertical grouping
- `.group-row`: horizontal grouping
- `.group-grid`: grid grouping
- `.flex-align-center`: centered text/alignment helper

### Content boxes

- `.box-border-left`: bordered explainer box with icon + text
- `.text-box`: inner text wrapper
- `.text-box-highlight`: highlighted callout box
- `.box-center`: centered card / placeholder / visual callout
- `.icon`: standard icon sizing/alignment for Font Awesome
- `.screenshot-shadow`: shadow for screenshots and cards

Prefer these primitives over creating ad hoc structures from scratch.

## Chapter Slide Color Rule

**Each new chapter slide should have a new color.**

Do not make all chapter slides share the same background color when building a new deck or extending an existing one.

Recommended pattern:

```html
<div class="chapter-container" style="background-color: var(--color-purple);">
```

This matches the pattern already used in `scanbox.se/index.html`.

Prefer to use the existing theme colors defined in `style.css` rather than introducing arbitrary hex values.

Preferred chapter color order:

1. `var(--color-teal)`
2. `var(--color-red)`
3. `var(--color-purple)`
4. `var(--color-blue)`
5. repeat from the start if more chapter slides are needed

Use distinct, intentional colors that still fit the DE visual language.

## Authoring Conventions

- Keep the first slides predictable: title, about DE, then client/prospect-specific content
- Reuse shared DE branding assets from `../img/` where possible
- Keep deck-specific screenshots and mockups inside that deck’s own `img/` folder
- If a deck contains interactive web demos, keep them inside that deck’s local subfolder such as `delflow/`
- If a deck uses custom JavaScript beyond the shared presentation scripts, keep it local to that deck
- Prefer simple, readable HTML over over-abstracted structures
- Preserve 1280x720 slide assumptions
- Preserve the `@media print` setup in `style.css`

## Working With Presentations

- For most decks, opening `index.html` directly in a browser is enough
- If a deck uses local JS modules or iframe demos, serve the repo locally, for example:

```bash
uv run python -m http.server
```

- `presentationmode.js` depends on the shared play button markup and `.slide-container`
- `pagenumber.js` depends on each slide being a `.slide-container`

### Rendering and validating slides

Use the root-level `render_slides.py` utility to render presentation slides with
Playwright:

```bash
uv run python render_slides.py <presentation>/index.html
```

- The script renders every `.slide-container` at 1280x720 and writes PNG files
  to `/tmp/slides-render` by default
- The script checks for text outside the slide bounds and exits with a non-zero
  status when overflow is detected
- Render selected slides with `--slides`, for example:

```bash
uv run python render_slides.py demex.se/utleverans/index.html --slides 3 7
```

- Set a separate screenshot directory with `--output-dir`
- Use `--chromium-executable` only when automatic Playwright Chromium discovery
  does not find a usable browser
- Inspect the generated screenshots after rendering; a passing geometry check
  does not replace visual review
- Run the utility as a plain command. Do not embed Playwright code in
  `python - <<'PY'` heredocs, because shell redirection prevents persistent
  command approval from matching
- Use the persistent approval prefix
  `["uv", "run", "python", "render_slides.py"]` when Chromium must run outside
  the sandbox

## Practical Guidance For Agents

When creating a new deck:

1. Start from an existing presentation folder that is structurally similar.
2. Keep the shared includes and play button.
3. Add clear HTML comments before every slide.
4. Build the standard DE title slide and about slide first.
5. Add chapter slides with unique colors per chapter.
6. Reuse `style.css` components before creating new patterns.
7. Use Tailwind for light layout adjustments, not as a replacement for the slide system.
8. Keep shared brand assets in `img/` and deck-specific assets inside the deck folder.

When editing an existing deck:

- keep the presentation self-contained
- avoid breaking shared assumptions used by `presentationmode.js` and `pagenumber.js`
- do not remove the slide comments
- do not edit generated `tailwind.css` by hand unless there is no other option

# Digital Edge client proposal style

Write in the style of a Digital Edge client proposal.

Use clear, formal business English aimed at manufacturing, ERP, and operations stakeholders. The tone should be calm, competent, practical, and collaborative. Avoid hype, slogans, or overly polished marketing language. Sound like a technical partner explaining useful work, not a salesperson.

Use client-specific operational vocabulary: ERP, Monitor, API, ODBC, operators, team leaders, shop floor, production, orders, inventory, work centers, data, reports, workflows, implementation, hosting, configuration, testing, support, and adaptations.

Prefer words such as:

- propose, provide, support, adapt, configure, deliver, implement
- streamline, reduce, improve, simplify, consolidate
- sufficient, suitable, reasonable, required, expected
- current, latest, specific, separate, regular, direct
- solution, system, app, workflow, integration, installation

Use "we" for Digital Edge and "you/your" for the client. Phrase the work as a partnership:

- "We propose to…"
- "We are happy to…"
- "We expect…"
- "We assume…"
- "Should you prefer…"
- "Following discussions…"

Structure paragraphs around practical reasoning:

1. Current situation or client need.
2. Problem or inefficiency.
3. Proposed system behavior.
4. Benefit to the client.
5. Caveat, assumption, price, or timeline where relevant.

Use medium-length explanatory sentences, often with subordinate clauses. Sentences may be somewhat dense but should remain readable. Favor concrete descriptions over abstract
claims. Example structure:

- "Without [solution], staff often [manual process]. With [solution], [data/workflow] is accessible [more directly]."
- "The system provides [feature] so that [user group] can [practical outcome]."
- "This works even when [constraint] because we configure [system] to [client-specific behavior]."

Use cautious, realistic modal verbs:

- "can" for possible benefits or capabilities
- "will" for committed deliverables
- "should" for expected agreements, requirements, or assumptions
- "may" for optional future work or caveats
- "would" for conditional alternatives

Keep the proposal grounded in implementation reality. Include assumptions, caveats, dependencies, access requirements, testing phases, hosting model, pricing terms, and future
opportunities. Do not overpromise. Make clear when something depends on ERP data quality, third-party API performance, client access, or future scoping.

Headings should be direct and functional:

- Purpose and Benefits
- Proposed Solution
- Technical Details
- Implementation Plan
- Timeline
- Price Offer and Terms
- Future Opportunities

Bullet points should list included features, responsibilities, adaptations, assumptions, or future enhancements. Bullets should be specific and operational rather than
promotional.

The style may include slightly non-native but understandable business phrasing, such as "we extend this proposal," "for your consideration," "included adaptations," or "larger
well-scoped features." Preserve the pragmatic, direct character of this style, but do not intentionally reproduce typos or grammatical mistakes.
