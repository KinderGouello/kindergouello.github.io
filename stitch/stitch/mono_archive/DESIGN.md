```markdown
# Design System Strategy: The Editorial Monolith

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Digital Curator."** 

This system moves away from the "web-as-an-app" aesthetic and toward a high-end editorial experience. It treats the browser viewport as a gallery wall or a premium large-format magazine. To break the "template" look, we employ **Intentional Asymmetry**: large-scale typography might be offset from the primary grid, and images are allowed to bleed off-canvas or overlap text. By combining a rigid Swiss-style grid with unexpected content placement, we create a tension that feels both structured and avant-garde.

## 2. Colors & Surface Philosophy
The palette is rooted in a "Noir-Industrial" foundation, using deep charcols and soft whites, punctuated by a vibrant, high-energy accent (`primary: #ffb5a0`).

*   **The "No-Line" Rule:** Standard 1px borders are strictly prohibited for sectioning. Structural boundaries must be defined solely through background shifts. For example, a `surface-container-low` section should transition directly into a `surface` background to define a change in content without "boxing" the user in.
*   **Surface Hierarchy & Nesting:** View the UI as physical layers of stacked fine paper. Use `surface-container-lowest` (#0e0e0e) for the deep background and `surface-container-highest` (#353534) for foreground interactive elements. This creates a tactile, nested depth that feels architectural rather than flat.
*   **The "Glass & Gradient" Rule:** To avoid a sterile look, use Glassmorphism for floating navigation or overlays. Utilize semi-transparent versions of `surface` with a `backdrop-blur` of 20px–40px. 
*   **Signature Textures:** Apply subtle linear gradients from `primary` (#ffb5a0) to `primary_container` (#250400) for hero CTA backgrounds. This introduces "visual soul" and a sense of luxury that flat hex codes cannot achieve.

## 3. Typography: The Editorial Voice
Typography is the primary graphic element. We use a high-contrast scale to create an authoritative hierarchy.

*   **Display & Headlines (Epilogue):** This is our "Swiss" influence. Epilogue is used at massive scales (`display-lg` at 3.5rem) with tight letter-spacing to create a graphic "block" of text. It conveys confidence and modernism.
*   **Body & Titles (Manrope):** Manrope provides a technical, clean counter-balance to the bold headlines. It ensures readability in long-form project descriptions while maintaining a premium, sans-serif feel.
*   **Labels (Space Grotesk):** We use Space Grotesk for utility text (dates, categories, tags). Its monospaced-adjacent personality provides a "meta-data" feel that separates functional information from editorial content.

## 4. Elevation & Depth
In this system, elevation is an optical illusion created by tonal shifts, not shadows.

*   **The Layering Principle:** Depth is achieved by stacking surface tokens. A project card using `surface-container-low` should be placed on a `surface` background. The slight shift in gray value creates a "soft lift."
*   **Ambient Shadows:** If a floating element (like a modal) requires a shadow, it must be nearly invisible. Use a 60px blur, 0px spread, and 4% opacity of the `on_surface` color. This mimics natural light diffracted through a room rather than a digital drop shadow.
*   **The "Ghost Border" Fallback:** If accessibility requires a stroke, use the `outline_variant` (#444748) at 15% opacity. It should be felt, not seen.
*   **Glassmorphism:** Use `surface_variant` at 60% opacity with a heavy blur for floating "back to top" buttons or menu bars to keep the interface feeling light and integrated.

## 5. Components & Graphic Layouts

### Buttons
*   **Primary:** High-contrast `primary` (#ffb5a0) background with `on_primary` (#601400) text. Sharp `0px` corners.
*   **Secondary:** Ghost-style buttons with no background. Use `title-sm` typography with a `primary` color underline that expands on hover.
*   **Interaction:** On hover, buttons should subtly shift in surface tone rather than "lifting" with a shadow.

### Cards & Lists
*   **Editorial Cards:** Forbid dividers. Use the Spacing Scale `spacing-16` (5.5rem) to separate project cards. 
*   **The "Bleed" Layout:** Images within cards should have no padding, extending to the edge of the container to maximize the graphic impact.
*   **Typography Overlays:** Allow `headline-lg` text to partially overlap imagery in project previews to create a layered, immersive feel.

### Input Fields
*   **Styling:** Underline-only style using `outline` (#8e9192). When focused, the underline transitions to `primary` with a 2px weight. 
*   **Labels:** Use `label-md` (Space Grotesk) sitting above the field in 50% opacity.

### Navigation
*   **The "Monolith" Nav:** A full-screen overlay using `surface_container_lowest` with `display-md` typography for menu items. Use smooth staggering animations for the links.

## 6. Do’s and Don’ts

### Do:
*   **Embrace the Void:** Use `spacing-24` (8.5rem) between major sections. White space is a luxury asset.
*   **Keep it Sharp:** Use `0px` radius for everything. Rounded corners break the Swiss-minimalist aesthetic.
*   **Use Massive Scales:** If a project title is important, don't be afraid to let it occupy 60% of the viewport width.

### Don’t:
*   **Don't use Dividers:** Never use a 1px line to separate content. Use a background color shift or a large vertical gap.
*   **Don't "Center" Everything:** Use the grid to create asymmetrical balances. A left-aligned headline balanced by a right-aligned image creates more visual interest than center-alignment.
*   **No Standard Shadows:** Avoid the default "Material" shadows. If it looks like a standard web app, it has failed the premium editorial requirement.

## 7. Motion & Immersive Transitions
*   **Page Transitions:** Use a "curtain" effect where the new page's `surface` color slides over the previous one.
*   **Micro-interactions:** Elements should fade in and slide up (20px) simultaneously using a "Power4.out" easing function for a smooth, high-end feel.
*   **Hover States:** When hovering over an image, use a subtle `scale(1.05)` and a color desaturation to draw focus.```