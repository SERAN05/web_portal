---
name: Neo-Brutalist Zine System
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1b1b1b'
  on-surface-variant: '#584140'
  inverse-surface: '#303030'
  inverse-on-surface: '#f1f1f1'
  outline: '#8c706f'
  outline-variant: '#e0bfbd'
  surface-tint: '#ae2f34'
  primary: '#ae2f34'
  on-primary: '#ffffff'
  primary-container: '#ff6b6b'
  on-primary-container: '#6d0010'
  inverse-primary: '#ffb3b0'
  secondary: '#705d00'
  on-secondary: '#ffffff'
  secondary-container: '#fdd73b'
  on-secondary-container: '#715d00'
  tertiary: '#625595'
  on-tertiary: '#ffffff'
  tertiary-container: '#a092d7'
  on-tertiary-container: '#362967'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad8'
  primary-fixed-dim: '#ffb3b0'
  on-primary-fixed: '#410006'
  on-primary-fixed-variant: '#8c1520'
  secondary-fixed: '#ffe173'
  secondary-fixed-dim: '#e8c426'
  on-secondary-fixed: '#221b00'
  on-secondary-fixed-variant: '#554500'
  tertiary-fixed: '#e7deff'
  tertiary-fixed-dim: '#ccbeff'
  on-tertiary-fixed: '#1e0e4e'
  on-tertiary-fixed-variant: '#4a3d7c'
  background: '#f9f9f9'
  on-background: '#1b1b1b'
  surface-variant: '#e2e2e2'
typography:
  display-xl:
    fontFamily: Space Grotesk
    fontSize: 80px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.1'
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  body-lg:
    fontFamily: Space Grotesk
    fontSize: 18px
    fontWeight: '500'
    lineHeight: '1.5'
  body-md:
    fontFamily: Space Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-bold:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1.0'
  label-mono:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.0'
    letterSpacing: 0.05em
spacing:
  unit: 4px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

This design system is a high-impact, Neo-Brutalist aesthetic rooted in the DIY ethos of punk rock posters and underground zines. It rejects the polished, safe conventions of modern SaaS design in favor of raw, intentional "unrefinement." The visual language is loud, technical, and unapologetic.

The system targets creators, subcultural hubs, and forward-thinking platforms that value authenticity over corporate slickness. It evokes an emotional response of urgency, tactile nostalgia, and rebellious energy. Every element feels physically cut and pasted onto the screen, utilizing high-contrast visuals and mechanical feedback to ground the digital experience in a physical, analog-inspired reality.

## Colors

The palette is built on a foundation of high contrast and saturated "poster" hues. 

- **Background:** The primary canvas uses a warm Cream (#FFFDF5) instead of pure white to mimic aged paper or newsprint.
- **Accents:** Hot Red, Vivid Yellow, and Soft Violet serve as the core functional accents. These are not used for subtle highlights but for bold blocks of color that demand attention.
- **Ink:** All text, borders, and shadows utilize Pure Black (#000000) to maintain a heavy, ink-on-paper feel.

Color application should be jarring and blocky. Use accents to differentiate sections or categorize content, avoiding gradients or soft transitions.

## Typography

This design system uses **Space Grotesk** exclusively to achieve a technical yet expressive geometric look. 

- **Headlines:** Use tight leading and negative letter-spacing for large display text. Headlines should feel "heavy" and consume significant visual real estate.
- **Hierarchy:** Lean into dramatic scale contrasts. Pair massive display type directly with small, utilitarian labels.
- **Styling:** Utilize All-Caps for labels and buttons to reinforce the poster aesthetic. Underlining should be used for emphasis rather than italics, using thick, 2px or 4px strokes.

## Layout & Spacing

The layout philosophy is based on **asymmetrical tension** and a rigid 4px baseline grid. 

- **Grid:** Use a 12-column fluid grid for desktop with wide 24px gutters. Elements should often overlap or "break" the grid slightly to mimic manual paste-up.
- **Composition:** Avoid centered layouts. Align content to the left or right edges aggressively. Use "sticker-style" layering where cards or images are rotated slightly (1-2 degrees) or offset from their containers.
- **Background Details:** Use halftone dot patterns or 20px graph-paper grid lines on the cream background to add texture and a "blueprint" feel.

## Elevation & Depth

Depth in this design system is expressed through **Hard Shadows** rather than lighting or blurs.

- **The Hard Shadow:** All interactive elements (cards, buttons, inputs) must feature a Pure Black (#000000) shadow with 100% opacity and 0px blur. 
- **Offsets:** Use a 4px offset for standard elements and an 8px offset for "featured" or hovering elements.
- **Stacking:** Hierarchy is determined by the shadow's depth. A larger offset suggests an element is "floating" higher above the page. Overlapping elements should use thick black borders to separate layers clearly.

## Shapes

The shape language is strictly **geometric and sharp**.

- **Corners:** No border-radius is permitted. All containers, buttons, and decorative elements must have 90-degree sharp corners.
- **Borders:** A standard 4px black border is required on all functional containers. This provides the "cut-out" look essential to the zine aesthetic.
- **Stickers:** Decorative shapes (stars, arrows, speech bubbles) should appear as high-contrast, flat vectors with the same 4px border and hard shadow.

## Components

- **Buttons:** Rectangular with 4px black borders. Default state has a 4px hard shadow. On `:active` or click, the button should translate 4px down and right, and the shadow should disappear, creating a mechanical "press" effect.
- **Cards:** Use Cream or one of the accent colors for the background. Cards should feature a 4px border and an 8px hard shadow. Layer them as if they are physical cards scattered on a table.
- **Inputs:** Thick black borders. Focus state changes the background to Vivid Yellow (#FFD93D) or Hot Red (#FF6B6B) with black text.
- **Checkboxes/Radios:** Square (sharp corners). Checked state should be a solid black fill or a large "X" mark.
- **Chips/Tags:** Small rectangular blocks of accent colors with 2px borders. No shadows for these smaller elements to keep them secondary.
- **Halftone Overlays:** Apply a halftone dot pattern to images or specific sections of the UI to increase the "printed" texture.
- **Dividers:** Use thick 4px or 8px black lines. Occasionally use "scalloped" or "torn paper" edge vectors for section breaks.