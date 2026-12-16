# Design System — One Naija

## 1. Design intent

**Character:** civic, clear, dependable, welcoming and inclusive.

**Design principle:** make civic participation feel approachable without compromising trust. Use strong hierarchy, forest-green structure, yellow actions, natural light surfaces and a deliberate mobile layout. Function, accurate information and predictable controls remain more important than decoration.

One Naija should not look like a generic AI-generated SaaS dashboard or a political campaign website. Avoid visual noise, partisan colour coding and promotional language. Do not copy the supplied charity-site reference's words, claims, metrics or assets.

## 2. Reference analysis: OpenStad

Reference: [OpenStad](https://openstad.org/) (homepage inspected for its information architecture and extracted visual metadata on 13 December 2026). It is a civic participation platform and is relevant as a product/design reference.

Useful patterns to adapt:

- A straightforward top navigation with grouped destinations and a visible sign-in/action path.
- A clear hero: one descriptive heading, short supporting text and a small number of actions.
- Participation-focused content sections that explain what people can do.
- Project/example cards that foreground real content rather than decorative graphics.
- Modular feature explanations, supporting documentation and a clear closing action.
- Professional, low-energy visual tone and no heavy shadow treatment.
- Mobile navigation that collapses without changing the information architecture.

Extracted OpenStad homepage branding metadata included a white background, dark blue/ink text, a green accent, Ubuntu headings, system-style body text, small corner radii and no primary-button shadow. These are observations about the reference, not One Naija tokens. Do not copy the OpenStad logo, text, images, exact page composition or proprietary assets.

## 3. One Naija design tokens (DEC-025)

Treat these values as the initial project-owned design system. If user testing or contrast measurement shows a problem, update tokens centrally and record the change.

DEC-025 supersedes the original navy/teal palette and small-radius component rules (including the earlier DEC-014 visual refinement). Earlier contrast ratios recorded in DEC-011/DEC-014 apply to the prior palette only; they are not current validation for these tokens.

### Colour

| Token | Value | Usage |
|---|---|---|
| `--color-canvas` | `#F7FAF6` | Main page surface. |
| `--color-surface-muted` | `#EDF2EB` | Neutral section backgrounds and subtle panels. |
| `--color-surface-teal` | `#E0F2E7` | Pastel green feature/location surfaces. |
| `--color-surface-warm` | `#FBF3DB` | Pastel yellow and warm section surfaces. |
| `--color-surface-peach` | `#F9E4DA` | Pastel secondary feature surface. |
| `--color-surface-lime` | `#F0F5CF` | Pastel lime feature surface. |
| `--color-text` | `#14231B` | Primary text on light surfaces. |
| `--color-text-muted` | `#4B5D51` | Secondary text and metadata on light surfaces. |
| `--color-border` | `#D4DED5` | Decorative dividers only. |
| `--color-border-strong` | `#52685A` | Form controls and meaningful UI boundaries. |
| `--color-primary` | `#0B3D2E` | Forest-green brand surfaces and primary links. |
| `--color-primary-hover` | `#082F24` | Hover/active forest state. |
| `--color-accent` | `#102A43` | Navy text and secondary actions. |
| `--color-accent-hover` | `#0B2034` | Hover/active navy state. |
| `--color-accent-strong` | `#102A43` | High-contrast navy text on pastel surfaces. |
| `--color-focus` | `#F5E84B` | Yellow CTA and keyboard focus on dark surfaces. |
| `--color-success` | `#166534` | Success text/state. |
| `--color-warning` | `#854D0E` | Warning text/state. |
| `--color-danger` | `#991B1B` | Error/destructive state. |
| `--color-info` | `#1E40AF` | Informational state. |

Add a distinct `--color-navy` token (`#102A43`) for headings, secondary actions and focus outlines on light surfaces. `--color-focus` is not used as a text colour on light backgrounds.

Do not communicate status by colour alone. Pair colour with a concise text label and, where useful, a non-decorative status marker. Use navy text on yellow primary CTAs, white text on forest panels, navy focus outlines on light surfaces and yellow focus outlines on forest/navy surfaces. Validate exact text/background pairs with an automated contrast tool and manual review before release.

### Contrast validation

Measured WCAG contrast ratios for the core semantic combinations:

| Foreground | Background | Minimum |
|---|---|---:|
| `#102A43` | `#F5E84B` | 7:1 |
| `#FFFFFF` | `#0B3D2E` | 7:1 |
| `#102A43` | `#F7FAF6` | 7:1 |
| `#4B5D51` | `#F7FAF6` | 4.5:1 |
| `#52685A` control boundary | `#F7FAF6` | 3:1 |
| `#F5E84B` focus indicator | `#0B3D2E` | 3:1 |

These are minimum acceptance thresholds, not a substitute for checking each actual component state. Revalidate after token changes.

### Typography

Use a fast system stack; do not load a remote font solely for decoration:

```css
font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont,
  "Segoe UI", sans-serif;
```

Fallbacks are expected. Do not use a font that is not bundled or available. Use a monospace stack only for technical identifiers or code, not for every form input.

| Role | Desktop starting size | Mobile starting size | Weight / line height |
|---|---:|---:|---|
| Landing display | 56–72px | 40–48px | 650–750 / 1.0–1.1 |
| H1 | 36–40px | 30–34px | 650–700 / 1.15–1.25 |
| H2 | 28–32px | 24–28px | 600–700 / 1.2–1.3 |
| H3 | 20–24px | 20–22px | 600 / 1.3 |
| Body | 16px | 16px | 400 / 1.5–1.6 |
| Small/meta | 14px | 14px | 400–500 / 1.4–1.5 |
| Label | 14–16px | 14–16px | 500–600 / 1.3 |

Keep paragraph line length around 60–75 characters where practical. Avoid oversized headings that push useful content below the fold on phones.

### Spacing and layout

- Base spacing: 4px. Common rhythm: 4, 8, 12, 16, 24, 32, 40, 48, 64px.
- Main content max width: approximately 1120–1200px.
- Reading content max width: approximately 720–800px.
- Desktop layouts may use a 12-column grid where it improves alignment; do not force every page into a visible grid.
- Page gutters: 16px mobile, 24px tablet, 32px desktop as a starting point.
- Use natural document flow; do not set fixed heights for text/content panels.

### Shape, border and depth

- Functional controls use a comfortable rounded-control radius (about 12px); primary CTAs may use a full pill shape.
- Coherent feature cards use about 20px radius. Hero and major section panels use about 28px radius.
- Keep radii consistent; do not nest multiple rounded containers without a clear hierarchy.
- Borders: 1px solid `--color-border` for separation; use the stronger token for controls and keyboard-relevant boundaries.
- No decorative drop shadows, gradients, glassmorphism, frosted panels or background blur.
- Create hierarchy with typography, spacing and restrained surface colours, not unnecessary nested cards.

### Icons and imagery

- Do not use emoji.
- Do not add arbitrary illustrative SVGs, abstract blob art, generic AI images or decorative icon grids.
- Prefer plain text labels. Use a small, consistent functional icon only when it improves recognition or compact navigation; provide an accessible name and do not make the icon the only label for a critical action.
- Use only real, relevant, licensed Nigerian photography from the asset registry. Never treat a generic stock photo as evidence of a One Naija project or community report.
- Landing photo slots are documented in `docs/ASSET_SOURCES.md` and below. A slot is not permission to publish an image: record creator, source, licence, modification status and visible attribution before filling it.
- Hero photo target: source image at least 1600×1200px, 4:3 crop, desktop display about 520×390 CSS px; mobile display full-width at 4:3 with a focal point that survives the crop. Existing Lagos photo only; keep its visible CC BY-SA 2.0 attribution.
- Future community context slot: source at least 1200×900px, 4:3 crop, desktop about 480×360 CSS px, mobile full-width; use only with a documented permission/licence and contextual attribution. Do not fill until reviewed.
- Future report-process slot: optional genuine product screenshot, minimum 1200px wide, responsive 16:10 crop; remove personal data and record its source/consent. No fabricated interface screenshot or user content.
- Maps are not required for the MVP; use clearly labelled State/LGA text.

## 4. Component styling contract

### Buttons

- Primary CTA: yellow fill, navy text, clear hover state and pill shape.
- Secondary: light surface, navy text and a visible border; forest-green filled actions use white text only when contrast is verified.
- Destructive: use clear text and a danger colour; require confirmation for irreversible actions.
- Disabled: distinguish clearly, do not reduce contrast to unreadable levels.
- Minimum tap target should aim for 44×44 CSS pixels. Where WCAG exceptions apply, still prefer comfortable targets.
- No animated bounce, gradient, glow or shadow.

### Inputs

- Visible label above the field.
- Help text and error text placed close to the relevant field.
- One-pixel border, clear focus ring and a sufficient hit area.
- Do not use placeholder text as the only label.
- Use correct input types, autocomplete attributes and mobile keyboard hints.
- Preserve entered values after server validation errors where safe.

### Cards and lists

- Use a card only when it groups a coherent object such as one issue or project.
- Use a plain list for navigation and simple rows.
- A report item should show title, category, status label, LGA/ward scope where appropriate, date and a short excerpt.
- Do not make every dashboard statistic or label a separate card.

### Tables

- Use semantic tables for genuinely tabular information.
- On narrow screens, provide a deliberate responsive transformation (for example, stacked labelled rows) rather than clipping columns.
- Right-align numerical columns; left-align descriptive text.

## 5. Motion

No decorative animation. Interaction feedback should be immediate. If a motion effect is genuinely needed for comprehension, keep it brief, support `prefers-reduced-motion` and never make content availability depend on animation.

## 6. Tone and content design

- Use plain Nigerian English and concise, neutral language.
- Prefer “Report an issue”, “Under review”, “Acknowledged” and “View update” over vague marketing terms.
- Do not use partisan language or emotionally manipulative prompts.
- Do not create fake report counts, official responses, partner logos, resident quotes or success metrics.
- Explain what happens after submission and who can see the report.
- Make privacy and moderation rules easy to find at the point of contribution.

## 7. Design acceptance checklist

- [ ] Same component has consistent appearance across pages.
- [ ] No gradients, glass effects, decorative shadows or emoji.
- [ ] No horizontal overflow at 360px viewport width.
- [ ] Keyboard focus is visible and not obscured.
- [ ] Text/background contrast meets WCAG 2.2 AA requirements.
- [ ] Controls have visible labels and comfortable touch targets.
- [ ] Landing layout has an intentional mobile composition at 360px and 390px, not only a scaled desktop grid.
- [ ] Image slots have approved sources, dimensions/crop guidance, licensing and attribution.
- [ ] Loading, empty, error, success and disabled states are designed.
- [ ] No fake content or decorative content that competes with the task.
- [ ] The design is recognisably One Naija, not a clone of OpenStad.
