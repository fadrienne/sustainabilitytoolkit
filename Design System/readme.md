# Sustainability Readiness Toolkit — Design System

## Company & product context

**Francesca Adrienne** is an independent Sustainability Consultant based in Victoria, Seychelles (connect@francescaadrienne.com | 2836805). Her flagship product is the **Sustainability Readiness Toolkit**, a 17-document digital toolkit (delivered as PDF/Word) that helps Seychelles tourism establishments — hotels and guesthouses, mostly without dedicated sustainability staff — work toward **Sustainable Seychelles (SS) certification**, the national tourism certification scheme administered by Seychelles' Ministry of Tourism. The toolkit covers the certification's 8 themes and 24 "Must" criteria: Management, Waste, Water, Energy, Staff, Conservation, Community, Guests.

There is no app, website, or Figma file in this brand today — the entire product surface is a set of branded Word/PDF documents plus a services/pricing sheet and a letter of engagement. This design system exists to let the same visual system (currently only expressed in Word) be reused consistently across any future digital surface: a website, a client portal, decks, or new document templates.

**Source material** (mounted local folder, not a repo — re-attach via the Import menu if these paths go stale):
- `Sustainability Toolkit/style-guide.md` — a hand-written digital style guide already extracted from the Word theme XML; the primary source for colour/type decisions here.
- `Sustainability Toolkit/Sustainability-Readiness-Toolkit-Overview.docx` / `.pdf` — toolkit overview, theme table, audience.
- `Sustainability Toolkit/Toolkit-Theme1-8-*.docx` — the eight theme documents (read Theme 1: Management in full).
- `Sustainability Toolkit/Toolkit-User-Guide.docx` — how the toolkit is structured and used.
- `Sustainability Toolkit/Certification-Readiness-Plan.docx` / `-Template.docx` — the R/A/G self-assessment plan.
- `Sustainability Toolkit/Toolkit-Pricing-Sheet.docx`, `Toolkit-Letter-of-Engagement.docx` — commercial documents, useful for tone.
- Colours and the "Century Gothic everywhere" typeface were verified directly against `word/document.xml` and `word/styles.xml` inside the .docx files (exact hex values `1A6B6B`, `E8F4F4`, `222222`, `555555`, `FFFFFF` — no other accents exist in the source).

No Figma file, GitHub repo, or logo file was provided.

## Content fundamentals

- **Voice**: plain-language, instructional, "you"-directed — the toolkit talks directly to the property owner/manager ("Your property needs a written document…", "Write a one-page policy…"). Never "we" or "I" except in the consultant's own contact/services copy.
- **Register**: practical and reassuring, never bureaucratic. Explicitly acknowledges small-business constraints: "It is designed for properties that may not have dedicated sustainability staff, large operational budgets, or prior experience with formal certification processes." Repeated framing throughout: low-cost, minimum viable action first, then optional stretch ideas.
- **Structure discipline**: every standard in a theme document uses the same seven-part shape — What this means, Minimum actions, Low-cost ideas, Who should do it, Records to keep, Common challenges. This repetition is a content pattern to preserve, not vary.
- **Casing**: document titles and section headers are set in full uppercase (ABOUT THIS THEME, SECTION 1 — POLICY); body copy and field labels are sentence case.
- **No emoji, no exclamation points, no hype language.** The tone is closer to a compliance handbook than marketing — even the pricing sheet is matter-of-fact ("SMALL / MEDIUM / LARGE", plain SCR figures).
- **Honesty about limits**: the User Guide is explicit about what the toolkit is *not* — "It does not replace the certification assessment," "It will not tell you whether your property is ready." Carry this candour into any new copy; don't oversell certainty of outcome.
- **Commercial copy** (pricing/letter of engagement) is plain contractual English — numbered parts, tick-boxes, explicit terms (payment windows, no-refund policy). No persuasive flourishes.

## Visual foundations

- **Colour**: a two-colour system — primary teal `#1A6B6B` and its light tint `#E8F4F4` — plus near-black body text `#222222` and grey meta text `#555555`. No other brand accent colours exist. Red/Amber/Green is a *separate, non-brand* system reserved strictly for the certification readiness status light (see Components → StatusBadge) — never blend it into the teal system or use it decoratively.
- **Type**: single typeface, Century Gothic, used for literally everything from the main title to body copy — no serif/sans pairing. Geometric, rounded, wide letterforms. A clear, uppercase-driven size hierarchy: doc title (largest, bold, uppercase, centred) → subtitle/theme name (bold, centred) → tagline (regular, small, grey, centred) → section header (bold, uppercase, left) → field label (bold, teal) → body (regular, near-black).
- **Backgrounds**: flat colour only — solid teal header bars, light teal tint content panels, white page background. No photography, no illustration, no gradients, no patterns/textures anywhere in the source.
- **Animation / interaction**: none exist in the source (it's a static print document). For any interactive surface built from this system, keep motion minimal and utilitarian — short opacity/colour transitions only (used in the Button and status-toggle components here), no bounce or elaborate easing.
- **Hover / press states**: not defined in the source (no interactive UI exists). This system defines a conservative default — darken teal by one step on hover (`--surface-brand` → `--surface-brand-strong`), tint background on ghost/secondary hover — rather than inventing opacity or scale effects.
- **Borders & shadows**: thin 1px borders in a muted teal-grey (`--border-subtle`), thin 2px teal rules under section headers. **No drop shadows anywhere** — cards separate from the page with a border and a flat tint fill, not elevation.
- **Corner radii**: small and utilitarian — 2px (buttons/pills) to 4px (cards). Never fully rounded rectangles other than the status-badge pill and tag chip.
- **Cards**: the "criterion card" pattern is the signature layout element — a solid teal header bar (number + full standard text, bold white) sitting directly on top of a light-teal-tint body with no gap, no shadow, and a 1px border framing the whole block.
- **Layout rules**: centred cover/title blocks; everything else left-aligned. Tables have a solid teal header row and tint body rows with alternating separation from a white 1px rule — no zebra-striping in grey. Footer is centred, small, and grey with a fixed three-part pattern.
- **Transparency / blur**: not used anywhere.
- **Imagery**: none in the source — no photos were embedded in any of the docx files checked (no `word/media/` folder in any of the six documents inspected).

## Iconography

No icon system, icon font, SVG set, emoji, or unicode-glyph icons appear anywhere in the source documents — the toolkit communicates entirely through typography, tables, and colour blocks (the R/A/G status light is the closest thing to an "icon," and it's a plain coloured dot). Do not introduce an icon library into this brand; if a future surface genuinely needs icons, flag it as a new decision for the consultant rather than assuming a system.

## No logo

No logo file, wordmark, or brand mark exists in any source material. Wherever a mark would normally go, this system renders the brand name in the display typeface (see `guidelines/brand-no-logo.card.html`) — never invent or approximate a logo.

**Font substitution flag**: Century Gothic is not a licensed web font and no font files were provided. This system falls back to **Poppins** (Google Fonts) as the nearest freely-licensable geometric sans with a full weight range. If you have the actual Century Gothic (or a licensed equivalent) font files, please share them and this system will be updated to use them directly via `@font-face`.

## Index

- `styles.css` — root stylesheet, imports everything below.
- `tokens/colors.css`, `tokens/typography.css`, `tokens/spacing.css` — design tokens.
- `guidelines/` — 12 foundation specimen cards (Colors, Type, Spacing, Brand groups) shown in the Design System tab.
- `components/core/` — Button, Tag.
- `components/feedback/` — StatusBadge (Red/Amber/Green readiness indicator).
- `components/content/` — SectionHeader, CriterionCard, OverviewTable, DocFooter (the four building blocks every theme document is made from).
- `ui_kits/toolkit-documents/` — interactive recreation of a theme document page and the Certification Readiness Plan.
- `thumbnail.html` — homepage tile.
- `SKILL.md` — portable skill file for using this system in Claude Code or elsewhere.

### Intentional additions

No component library, codebase, or Figma file defined an inventory, so this system authors a small standard set sized to the brand's actual needs (documents, not an app): **Button** and **Tag** are additions with no direct precedent in the Word documents, included because any future digital surface (website, portal) will need a basic call-to-action and a theme-label chip — both styled strictly from the existing teal/tint/type system, inventing no new colour or shape language.
