# Design System — One Naija

## 1. Design intent

**Character:** civic, clear, dependable, restrained and inclusive.

**Design principle:** function before decoration. The interface should feel like a well-run public service: clear labels, visible information, predictable controls and a strong sense of where the user is.

One Naija should not look like a generic AI-generated SaaS dashboard or a political campaign website. Avoid visual noise and promotional language. The quality should come from spacing, typography, hierarchy, consistency and careful interaction design.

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

## 3. One Naija design tokens

Treat these values as the initial project-owned design system. If user testing or contrast measurement shows a problem, update tokens centrally and record the change.

### Colour

| Token | Value | Usage |
|---|---|---|
| `--color-canvas` | `#FFFFFF` | Main page surface. |
| `--color-surface-muted` | `#F3F5F7` | Section backgrounds, subtle panels, table striping. |
| `--color-surface-teal` | `#EDF7F5` | Civic, educational and location-explanation sections. |
| `--color-surface-warm` | `#F8F7F4` | Subtle warm-neutral section alternation. |
| `--color-text` | `#111827` | Primary text. |
| `--color-text-muted` | `#4B5563` | Secondary text, metadata. |
| `--color-border` | `#D1D5DB` | Dividers, input borders, card outlines. |
| `--color-border-strong` | `#6B7280` | Form controls and meaningful UI boundaries. |
| `--color-primary` | `#002D62` | Primary actions, links and selected navigation. |
| `--color-primary-hover` | `#001F46` | Hover/active primary state. |
| `--color-accent` | `#0F766E` | Restrained secondary actions and civic accents. |
| `--color-accent-hover` | `#0B5F5B` | Teal hover/active state. |
| `--color-accent-strong` | `#075F5B` | Teal text on pale teal surfaces. |
| `--color-focus` | `#F4B400` | Keyboard focus indicator on navy surfaces. |
| `--color-success` | `#166534` | Success text/state. |
| `--color-warning` | `#854D0E` | Warning text/state. |
| `--color-danger` | `#991B1B` | Error/destructive state. |
| `--color-info` | `#1E40AF` | Informational state. |

Do not communicate status by colour alone. Pair colour with a concise text label and, where useful, a non-decorative status marker. Validate actual text/background pairs with an automated contrast tool and manual review before release.

### Contrast validation

Measured WCAG contrast ratios for the core semantic combinations:

| Foreground | Background | Ratio | Result |
|---|---|---:|---|
| `#111827` | `#FFFFFF` | 17.74:1 | AAA text |
| `#4B5563` | `#FFFFFF` | 7.56:1 | AAA text |
| `#002D62` | `#FFFFFF` | 13.53:1 | AAA text |
| `#002D62` | `#F3F5F7` | 12.38:1 | AAA text |
| `#FFFFFF` | `#002D62` | 13.53:1 | AAA text |
| `#FFFFFF` | `#0F766E` | 5.47:1 | AA text |
| `#075F5B` | `#EDF7F5` | 6.87:1 | AA text |
| `#166534` | `#FFFFFF` | 7.13:1 | AA/AAA text |
| `#166534` | `#F3F5F7` | 6.52:1 | AA/AAA text |
| `#854D0E` | `#FFFFFF` | 6.85:1 | AA/AAA text |
| `#854D0E` | `#F3F5F7` | 6.27:1 | AA text |
| `#991B1B` | `#FFFFFF` | 8.31:1 | AA/AAA text |
| `#991B1B` | `#F3F5F7` | 7.60:1 | AA/AAA text |
| `#1E40AF` | `#FFFFFF` | 8.72:1 | AA/AAA text |
| `#1E40AF` | `#F3F5F7` | 7.98:1 | AA/AAA text |
| `#6B7280` | `#FFFFFF` | 4.83:1 | AA UI component boundary |
| `#6B7280` | `#F3F5F7` | 4.42:1 | AA UI component boundary |
| `#6B7280` | `#EDF7F5` | 4.43:1 | AA UI component boundary |
| `#F4B400` | `#002D62` | 7.33:1 | Navy-surface focus indicator |
| `#002D62` | `#FFFFFF` | 13.53:1 | Light-surface focus indicator |

The decorative `#D1D5DB` border remains unsuitable as a text-control boundary. Use `#6B7280` for input, select and other required control boundaries. Revalidate exact ratios if tokens change.

### Typography

Use a fast system stack; do not load a remote font solely for decoration:

```css
font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont,
  "Segoe UI", sans-serif;
```

Fallbacks are expected. Do not use a font that is not bundled or available. Use a monospace stack only for technical identifiers or code, not for every form input.

| Role | Desktop starting size | Mobile starting size | Weight / line height |
|---|---:|---:|---|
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

- Functional controls: 2–4px radius maximum.
- Main panels: square or 2px radius.
- Borders: 1px solid `--color-border` for separation.
- No decorative drop shadows.
- No gradients, glassmorphism, frosted panels or background blur.
- Do not create depth using arbitrary nested cards. Use typography, spacing and rules to group content.

### Icons and imagery

- Do not use emoji.
- Do not add arbitrary illustrative SVGs, abstract blob art, generic AI images or decorative icon grids.
- Prefer plain text labels. Use a small, consistent functional icon only when it improves recognition or compact navigation; provide an accessible name and do not make the icon the only label for a critical action.
- Use real, relevant photography only when it helps a civic report or explains a real project. Do not use random stock photos as filler.
- Maps are not required for the MVP; use clearly labelled State/LGA text.

## 4. Component styling contract

### Buttons

- Primary: deep navy fill, white text, compact but comfortable shape.
- Secondary: white/light surface, navy or dark text, 1px border.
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
- [ ] Loading, empty, error, success and disabled states are designed.
- [ ] No fake content or decorative content that competes with the task.
- [ ] The design is recognisably One Naija, not a clone of OpenStad.
