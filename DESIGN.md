---
name: "Max Klok Portfolio"
description: "A clean evidence-editorial portfolio connecting people, systems and ownership."
colors:
  editorial-ground: "#f7f6f2"
  editorial-ink: "#171717"
  secondary-copy: "#636665"
  hairline: "#d8dad6"
  route-blue: "#315dff"
  human-red: "#d94738"
  attention-ochre: "#c78316"
typography:
  display:
    fontFamily: '"Barlow Condensed", "Arial Narrow", sans-serif'
    fontSize: "clamp(3.75rem, 7vw, 6rem)"
    fontWeight: 900
    lineHeight: 0.89
    letterSpacing: "-0.025em"
  headline:
    fontFamily: '"Barlow Condensed", "Arial Narrow", sans-serif'
    fontSize: "clamp(2.5rem, 4.7vw, 5rem)"
    fontWeight: 900
    lineHeight: 0.89
    letterSpacing: "-0.025em"
  body:
    fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "-0.006em"
  metadata:
    fontFamily: '"Barlow Condensed", "Arial Narrow", sans-serif'
    fontSize: "0.72rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.16em"
  wordmark:
    fontFamily: '"Barlow Condensed", "Arial Narrow", sans-serif'
    fontSize: "1.35rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.055em"
rounded:
  square: "0"
spacing:
  gutter-desktop: "28px"
  gutter-tablet: "18px"
  gutter-mobile: "16px"
  section: "clamp(100px, 10vw, 170px)"
  section-mobile: "78px"
components:
  navigation:
    backgroundColor: "{colors.editorial-ground}"
    textColor: "{colors.editorial-ink}"
    typography: "{typography.metadata}"
    rounded: "{rounded.square}"
    height: "64px"
  project-index:
    backgroundColor: "{colors.editorial-ground}"
    textColor: "{colors.editorial-ink}"
    rounded: "{rounded.square}"
    padding: "0 0 30px"
  evidence-route:
    backgroundColor: "{colors.editorial-ground}"
    textColor: "{colors.editorial-ink}"
    rounded: "{rounded.square}"
    padding: "18px 14px 12px 0"
---

# Design System: Max Klok Portfolio

## Overview

**Creative North Star: "Evidence Editorial"**

The portfolio is a quiet, image-led editorial sequence. Near-white breathing room, confident artefact scale, thin information layers and calm density shifts let recruiters scan quickly without turning the work into an agency reel. The interface supports the evidence; it does not perform around it.

People → evidence → systems → ownership remains the intellectual thread. Karabijn makes that thread visible as a scroll-linked route from street research to the integrated map, while the remaining projects use the same clear pacing for physical, spatial and configurable work.

**Key Characteristics:**

- Condensed, high-impact headings balanced by calm system-sans body copy.
- Large, clean image fields separated by fine rules rather than card chrome.
- Restrained neutral ground with three purposeful signal colors.
- One authored evidence journey; no repeated reveal system.

## Colors

The palette is warm-neutral and print-like. Editorial Ground carries the page, Editorial Ink provides high-contrast structure, Secondary Copy softens explanatory text, and Hairline separates information without boxing it in.

- **Route Blue:** active navigation, the evidence route, links and the editorial bridge.
- **Human Red:** selective human emphasis and key headline inflection.
- **Attention Ochre:** visible keyboard focus and uncertainty cues.

**The Signal-Color Rule.** Blue shows movement or active structure, red marks human emphasis, and ochre marks attention or uncertainty. Never use them as ambient decoration.

**The Clean-Ground Rule.** Preserve broad near-white fields. Source artefacts may retain their own internal whites and colors, but the interface must not add gradients or tinted card clutter.

## Typography

Barlow Condensed leads the hierarchy. Headings are uppercase, black-weight, tightly tracked and balanced; they establish Max's industrial editorial voice without covering the evidence. Body copy stays open, direct and first-person in Inter or the system sans stack.

Barlow Condensed also carries the MAX KLOK wordmark, section indexes, evidence metadata, short labels and codes. Metadata is lighter and more widely tracked than display copy.

**The Two-Voice Rule.** Condensed type names and indexes; the neutral sans explains. Do not add a third display face.

## Layout

The desktop canvas caps at 1440px with 28px side gutters and generous section rhythm. Layout is clean and image-led: featured work spans the full 12-column grid, secondary projects use three equal columns, and Karabijn pairs a narrower narrative column with a dominant map field. Thin rules provide chapter pacing.

At 1100px, the identity thread and six-stage route reflow into compact two-row arrangements. At 820px, navigation becomes a controlled mobile menu, the intro and Karabijn hero stack, project cards use two columns, and the route becomes two columns. At 560px, gutters are 16px, sections use 78px vertical padding, projects and route stages become single-column, and image height remains substantial. Wide evidence tables scroll inside their wrapper; system maps crop progressively or open in the lightbox instead of becoming unreadable.

**The Image-Scale Rule.** Give each primary artefact enough space to be understood before adding explanation. Use captions, detail crops and zoom for complexity—not miniature thumbnails.

## Elevation & Depth

The interface is flat by default. Hierarchy comes from scale, whitespace, hairlines and tonal contrast. Shadows are limited to subtle structural states: the sticky header after scrolling, the access-proof sheet, and the modal lightbox. Project indexes remain unboxed and shadowless.

## Shapes

The form language is square and precise. Hairlines, straight image edges, route lines and small circular stage markers organize the page. Avoid pills, floating bento panels and ornamental rounding.

## Components

### Navigation

Keep the header slim and sticky: 64px on desktop and 58px on mobile. Barlow Condensed labels sit on the editorial ground; the active item receives a 1px blue underline. The mobile menu button is at least 44×44px and keeps its label, expanded state and visible panel synchronized.

### Project index

Projects are image-first links, not filled cards. The featured project spans the grid with its artefact left and metadata right; secondary projects align in three columns. Hover may lift a project by 4px and slightly increase image contrast, but copy colors and structure remain calm.

### Scroll-linked Karabijn route

The six stages stay ordered Access → Evidence → Patterns → System → Co-creation → Handover. While the hero crosses the viewport, one blue line scales from left to right, the active stage sharpens and lifts, completed stages remain legible, and the oversized KARABIJN watermark drifts subtly. Updates are throttled through animation frames. Do not add independent section reveals or decorative parallax.

### Evidence figures and lightbox

Original artefacts use semantic figures, factual captions and descriptive alt text. Zoomable evidence is a real button with a visible action label. The native dialog moves focus to a 44×44px close control, supports keyboard dismissal and restores focus to the trigger.

### Evidence and provenance

Archive-exact system maps are primary evidence and remain SVGs. Explanatory reconstructions must never be framed as verbatim participant records. Keep participants anonymised and do not invent quotes, outcomes or imagery. Shipping rasters remain optimized WebP derivatives with matching provenance sidecars; update the asset manifest whenever sources or derivatives change.

### Interaction, motion and accessibility

All links and buttons need the visible 3px ochre focus outline with 4px offset. Preserve the skip link, semantic headings, useful alt text, current-navigation state, horizontally scrollable tables and 44px minimum controls. Hover cannot be the only route to information or operation.

Reduced motion has content parity. When the preference is active at load, the scroll route is not initialized; smooth scrolling and transitions collapse, active-step and card-lift transforms are removed, and every stage, map and control remains visible and usable.

## Do's and Don'ts

### Do:

- **Do** lead project chapters with strong imagery or an original artefact, then layer concise explanation.
- **Do** use condensed display type for headings and indexes, with neutral sans reserved for explanation.
- **Do** preserve first-person, evidence-backed copy and trace every important claim to a source or decision.
- **Do** verify desktop, 390px mobile, keyboard flow, reduced motion, table scrolling and lightbox focus after structural edits.
- **Do** update provenance sidecars and the asset manifest when imagery changes.

### Don't:

- **Don't** shrink complex maps into generic cards or replace available SVGs with screenshots.
- **Don't** present reconstructions as archive exports or add invented claims, quotes or sensitive participant detail.
- **Don't** add gradients, pills, floating bento chrome, decorative shadows, generic agency-reel pacing or repeated reveal animations.
- **Don't** let motion compete with reading, hide content or diverge from reduced-motion behavior.
- **Don't** copy the quality bar's personal identity, copy, imagery, layout details or presentation-specific branding.
