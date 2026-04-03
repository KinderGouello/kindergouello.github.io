# Design System Strategy: Engineering Authority

## 1. Overview & Creative North Star: The Architectural Monolith
The Creative North Star for this design system is **"The Architectural Monolith."** We are moving away from the "web-standard" modular look toward a visual language that feels cast in stone and steel. This is a high-end B2B experience that communicates "Engineering Authority" through structural permanence, massive typographic scales, and an absolute rejection of decorative clutter.

To achieve this, we utilize a **0px Roundedness Scale**. Every element—from primary buttons to large-scale hero containers—is hard-edged. This sharpness creates a psychological sense of precision and structural integrity. We break the monotony of the grid through intentional asymmetry: massive `display-lg` headlines that bleed across column lines and content blocks that use "Tonal Layering" rather than lines to define their boundaries.

---

## 2. Colors: High-Contrast Precision
Our palette is a study in "Functional Brutalism." We lead with a high-contrast electric blue (`primary: #0040a1`) that ensures WCAG AA compliance across our neutral foundation.

### The "No-Line" Rule
**1px solid borders are strictly prohibited for sectioning.** To separate content, designers must use background shifts. For instance, a section utilizing `surface-container-low` should sit directly against the `surface` background. The boundary is the color change itself, creating a cleaner, more sophisticated architectural "seam."

### Surface Hierarchy & Nesting
Treat the UI as a series of physical slabs. Use the tiers to define importance:
*   **Lowest Layer:** `surface` (#fcf9f8) - The base foundation.
*   **Secondary Layer:** `surface-container-low` (#f6f3f2) - For large secondary content areas.
*   **Focus Layer:** `surface-container-highest` (#e5e2e1) - For elevated functional zones.

### Signature Textures & Glassmorphism
For floating navigation or high-end modal overlays, use **Glassmorphism**. Apply a semi-transparent `surface` color with a `backdrop-blur` of 20px. This allows the structural geometry of the background to bleed through, softening the edges of the "Monolith" without losing its sharp 0px corners.

---

## 3. Typography: The Editorial Voice
We pair the geometric technicality of **Space Grotesk** for structural headings with the utilitarian clarity of **Inter** for data and body copy.

*   **Display (Space Grotesk):** Use `display-lg` (3.5rem) with tight letter-spacing (-0.02em) to create "Engineering Authority." These should feel like signage on a building.
*   **Headlines (Space Grotesk):** `headline-lg` through `headline-sm` drive the narrative. They must always be high-contrast against the background (using `on-surface`).
*   **Body & Labels (Inter):** These are the "blueprint notes" of the system. `body-md` (0.875rem) is the workhorse. Keep line heights generous (1.5x) to balance the density of the bold headlines.

---

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are largely discarded in favor of **Tonal Layering**. Depth is a result of material stacking, not "light" from a single source.

*   **The Layering Principle:** Place a `surface-container-lowest` (#ffffff) card on a `surface-container` (#f0edec) background to create a "lift" effect. The contrast provides the depth.
*   **Ambient Shadows:** If an element must float (e.g., a critical popover), use a shadow tinted with `on-surface`. **Specs:** `0px 20px 40px rgba(28, 27, 27, 0.06)`. It should feel like an ambient occlusion, not a dark glow.
*   **The Ghost Border Fallback:** If accessibility requires a stroke (e.g., in high-glare environments), use `outline-variant` (#c3c6d6) at 20% opacity. Never use 100% opaque lines.

---

## 5. Components: Structural Elements

### Buttons (The Foundation)
*   **Primary:** Solid `primary` (#0040a1) with `on-primary` (#ffffff) text. **0px corners.** Use `spacing-10` (2.25rem) for height to maintain a "monumental" feel.
*   **Secondary:** `secondary-container` (#d7e4ec) background with `on-secondary-container` (#5a666d) text. 
*   **Tertiary:** Text-only using `primary`, but with an underline that only appears on hover.

### Inputs & Fields
*   **Structure:** No 4-sided borders. Use a bottom-only border (2px) of `outline` (#737785).
*   **State:** On focus, the bottom border transitions to `primary` (#0040a1) with a 2px thickness.
*   **Background:** Use `surface-container-low` for the input area to differentiate it from the base page.

### Cards & Lists (The Modern Editorial)
*   **Constraint:** **Dividers are forbidden.** 
*   **Spacing:** Use `spacing-8` (1.75rem) to separate list items. 
*   **Interaction:** On hover, a list item should shift from `surface` to `surface-container-high`. The color shift is the only indicator of the hit area.

### Additional Component: The "Architectural Breadcrumb"
*   A specialized nav component using `label-md` in all caps. Each level is separated by a vertical bar (`|`) rather than a slash, reinforcing the verticality of the design system.

---

## 6. Do’s and Don’ts

### Do:
*   **Do** use extreme vertical white space (e.g., `spacing-24`) between major sections to let the "Monoliths" breathe.
*   **Do** align text to a strict left-aligned grid. Center-alignment is rarely used in "Engineering Authority."
*   **Do** use `tertiary` (#822800) sparingly as a "Warning" or "High-Attention" accent for technical alerts.

### Don’t:
*   **Don’t** use any rounded corners. Even a 2px radius breaks the "Architectural Monolith" aesthetic.
*   **Don’t** use shadows to define cards. Use the tonal shift between `surface` and `surface-container` tiers.
*   **Don’t** use vibrant gradients. If a gradient is required, it must be a subtle transition from `primary` (#0040a1) to `primary-container` (#0056d2).