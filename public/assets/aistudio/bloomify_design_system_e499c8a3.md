---
name: "Bloomify Editorial Botanical"
description: "A serene, romantic, and tactile e-commerce design system for Bloomify, a Bangladesh-based floral and personalized gifting boutique."
---

## Overview

Bloomify is a personalized gifting boutique in Bangladesh where customers combine fresh flowers, artisanal chocolates, plush toys, perfumes, jewelry, watches, and handmade keepsakes into thoughtful gift packages. The interface should evoke calm, warmth, and effortless elegance—like stepping into a sunlit floral atelier. Generous cream whitespace, soft blush-pink surfaces, botanical sage accents, and refined editorial serif typography create a peaceful, unhurried browsing experience while keeping pricing in BDT (৳), same-day Dhaka delivery, and the signature Build Your Own Gift journey crystal clear.

The design style blends **Editorial Minimalism** with **Soft Tactility**: clean negative space, gentle rounded corners, subtle ambient shadows, and crisp photography take center stage without visual clutter.

## Colors

The palette pairs Bloomify's signature **Dusty Rose** (`#B76E82`), **Blush Pink** (`#F6E8E8`), **Cream** (`#FAF6EF`), **Sage Green** (`#87947B`), **Charcoal** (`#44353B`), and **White** (`#FFFFFF`) with accessible deep-rose and botanical-sage interactive roles.

- **Brand Tokens (`dusty-rose`, `blush-pink`, `cream`, `sage-green`, `charcoal`, `white`)**: Preserved verbatim for brand surfaces, decorative accents, borders, and editorial highlights.
- **Interactive Primary (`primary` / `on-primary`)**: Uses a deeper dusty-rose tone (`#8C4A5D`) paired with `#FFFFFF` so primary CTAs and active badges meet WCAG AA 4.5:1 contrast.
- **Surfaces**: Built on warm Cream (`#FAF6EF`) as the page canvas, Pure White (`#FFFFFF`) for elevated product cards, and Blush Pink (`#F6E8E8`) for soft promotional bands and category containers.
- **Text (`on-surface`, `on-surface-variant`)**: Charcoal (`#44353B`) provides warm, high-contrast reading for headings and prices, while muted plum-gray (`#6B5A60`) handles secondary metadata and ratings.

```yaml
colors:
  dusty-rose: "#B76E82"
  blush-pink: "#F6E8E8"
  cream: "#FAF6EF"
  sage-green: "#87947B"
  charcoal: "#44353B"
  white: "#FFFFFF"
  primary: "#8C4A5D"
  on-primary: "#FFFFFF"
  primary-container: "#F6E8E8"
  on-primary-container: "#44353B"
  secondary: "#56624C"
  on-secondary: "#FFFFFF"
  secondary-container: "#E8F5D8"
  on-secondary-container: "#283420"
  surface: "#FAF6EF"
  on-surface: "#44353B"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F6E8E8"
  surface-container: "#F3ECE4"
  surface-container-high: "#EAE0D5"
  on-surface-variant: "#6B5A60"
  outline: "#9F8C93"
  outline-variant: "#E6D8DC"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

**Playfair Display** anchors all display and section headings with romantic editorial grace, while **Poppins** handles navigation, product details, BDT pricing (`tabular-nums`), and body copy for crisp legibility across desktop and mobile viewports.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 64px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Playfair Display"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 52px
    letterSpacing: -0.25px
  display-md-mobile:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.2px
  headline-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Playfair Display"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Poppins"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.2px
  label-md:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.3px
  label-sm:
    fontFamily: "Poppins"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.4px
```

## Layout & Spacing

Desktop layouts use a **12-column centered container** (`max-w-[1280px]`) with generous horizontal breathing room (`32px` page padding on desktop, `16px` on mobile) and an `8px` base spacing grid. Sections are separated by generous vertical rhythm (`64px`–`80px`) so each collection—Hero, Categories, Gift Builder, Occasions, Bestsellers, Hampers, Same-Day Delivery, Testimonials, and Gallery—feels calm and uncrowded.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 32px
```

## Elevation & Depth

Bloomify uses **Tonal Layering** combined with **Soft Ambient Shadows**. Elevated product cards sit in crisp White (`#FFFFFF`) against the warm Cream (`#FAF6EF`) canvas with a subtle `1px` warm outline (`outline-variant`) and a diffused rose-charcoal shadow on hover (`0 12px 32px -8px rgba(68, 53, 59, 0.08)`). Avoid heavy drop shadows or harsh dark borders.

## Shapes

All containers, photography frames, and interactive controls use **soft, organic rounded corners** to echo flower petals and gift ribbons. Buttons and badges use pill radii (`full`), product cards use `16px` (`lg`), and editorial hero/promotional banners use `24px` (`xl`). Nested thumbnails inside padded cards step down one radius level (`12px` `md`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel gentle, unhurried, and tactile—like unwrapping a ribbon. Hover states on cards and buttons transition smoothly (`200ms` ease-out) using only `transform`, `opacity`, and color changes.

```yaml
motion:
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  surface-enter:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice**: Warm, heartfelt, poetic yet clear—never pushy or overly salesy. Copy celebrates personal connection ("Make Every Moment Bloom", "Crafted with fresh blooms & thoughtful keepsakes").
- **Capitalisation**: Title Case for navigation items, section headings, and product titles; Sentence case for descriptions, testimonials, and helper text.
- **Currency & Local Context**: All prices are formatted in Bangladeshi Taka with the `৳` symbol and `tabular-nums` (e.g., `৳1,850`, `৳70` inside Dhaka, `৳130` outside Dhaka, free delivery over `৳1,000`).
- **Action Labels**: Specific, inviting verb phrases ("Explore Gifts", "Create Your Own Gift", "Add to Bag", "Customize Gift Box").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
