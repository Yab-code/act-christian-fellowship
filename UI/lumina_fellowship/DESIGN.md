---
name: Lumina Fellowship
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#45464d'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#904d00'
  on-secondary: '#ffffff'
  secondary-container: '#fe932c'
  on-secondary-container: '#663500'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#002114'
  on-tertiary-container: '#069669'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#ffdcc3'
  secondary-fixed-dim: '#ffb77d'
  on-secondary-fixed: '#2f1500'
  on-secondary-fixed-variant: '#6e3900'
  tertiary-fixed: '#85f8c4'
  tertiary-fixed-dim: '#68dba9'
  on-tertiary-fixed: '#002114'
  on-tertiary-fixed-variant: '#005137'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display-hero:
    fontFamily: Plus Jakarta Sans
    fontSize: 56px
    fontWeight: '800'
    lineHeight: 64px
    letterSpacing: -0.03em
  display-hero-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '800'
    lineHeight: 44px
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  editorial-quote:
    fontFamily: Merriweather
    fontSize: 22px
    fontWeight: '300'
    lineHeight: 36px
    letterSpacing: 0em
  editorial-quote-mobile:
    fontFamily: Merriweather
    fontSize: 18px
    fontWeight: '300'
    lineHeight: 30px
    letterSpacing: 0em
  scripture-text:
    fontFamily: Merriweather
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: 0.01em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: -0.005em
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0.005em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2.5rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system expresses a vibrant, inclusive, and grounded collegiate community. The visual language balances contemporary warmth with intellectual and spiritual depth, avoiding institutional stuffiness or outdated clichés. It blends Modern Humanist clarity with thoughtful editorial accents.

### Personality & Tone
- **Welcoming & Grounded:** Intentional, approachable, and authentic. The space feels like a well-lit living room and an engaging college campus hub.
- **Youthful & Energetic:** Dynamic hierarchy, inviting micro-interactions, and confident accents of sunlit amber and growth-oriented emerald.
- **Reflective & Meaningful:** Quiet, literary editorial moments that elevate scripture, student testimonies, and devotional passages.

### Visual Aesthetic
A clean, contemporary interface characterized by soft natural light, warm slate foundations, refined card surfaces, and tactile micro-details. Generous breathing room, subtle inner borders, and gentle elevation layers create an interface that feels dependable, warm, and distinctly student-focused.

## Colors

The palette establishes an atmosphere of grounded confidence, energetic hope, and communal vitality.

### Palette Architecture
- **Primary Navy (`#0F172A`, `#1E293B`):** Conveys depth, stewardship, and focus. Used for dominant typography, strong surfaces, navigation bars, and anchor interactive components.
- **Secondary Gold / Amber (`#F59E0B`, `#D97706`):** Captures light, hospitality, and spiritual vibrancy. Used for high-impact calls to action, active indicators, event spotlights, and highlight badges.
- **Tertiary Emerald / Sage (`#059669`, `#10B981`):** Represents fellowship, outreach, small groups, and life together. Ideal for community tags, growth trackers, attendance confirmations, and active status indicators.
- **Warm Canvas & Surfaces (`#F8FAFC`, `#F1F5F9`, `#FFFFFF`):** Replaces clinical bright whites with an organic, comfortable backdrop that reduces glare during study or late-night reading.
- **Neutral Slate (`#64748B`, `#94A3B8`, `#CBD5E1`):** Provides structured metadata, secondary descriptions, dividers, and disabled states.

### Semantic Rules
- Primary CTAs leverage vibrant amber (`#D97706`) with high-contrast slate navy text (`#0F172A`) or deep navy (`#0F172A`) with crisp white text to guarantee WCAG AAA compliance.
- Interactive states use soft tint overlays: 10% opacity fills on hover and 15% on press states.
- Error states employ crimson (`#DC2626`), while success confirmation defaults to community emerald (`#059669`).

## Typography

The typographic system creates an interplay between contemporary UI efficiency and contemplative, literary grace.

### Primary Font: Plus Jakarta Sans
Used across interface shells, navigation, forms, headings, and functional body copy. Its geometric structure paired with humanist openness delivers instant readability on mobile screens and conveys a modern, welcoming energy.

### Accent Font: Merriweather
Reserved strictly for editorial expressions: Bible verses, devotional reflections, leader essays, and student testimony quotes. Merriweather introduces warmth, credibility, and contemplative cadence, setting spiritual content distinctively apart from functional navigation.

### Implementation Guidelines
- Restrict uppercase transformations to `label-sm` (tracking `0.04em`) when applied to micro-categories or tag metadata.
- Never use Merriweather for UI buttons, forms, or structural titles.
- In scripture citations (e.g., *Micah 6:8*), pair italicized Merriweather with a small-caps Plus Jakarta Sans chapter-verse label.

## Layout & Spacing

A responsive 12-column layout grid structures content across larger viewports, transitioning systematically into a 4-column system on mobile devices.

### Grid Architecture
- **Desktop (1024px and up):** 12-column fluid grid, maximum content width `1280px`, margin `2.5rem`, gutter `1.5rem`.
- **Tablet (640px to 1023px):** 8-column fluid grid, margin `2rem`, gutter `1.25rem`.
- **Mobile (up to 639px):** 4-column fluid grid, margin `1.25rem`, gutter `1rem`.

### Spacing Principles
- Consistent 8pt/4pt mathematical scale.
- Section intervals follow generous vertical breathing rooms (`space-xl` and above) to evoke calm and focus.
- Micro-grouping inside cards utilizes `space-xs` and `space-sm` for related tags and metadata, while element groups separate via `space-md` and `space-lg`.

## Elevation & Depth

This design system avoids heavy drop shadows, instead utilizing layered warm surface containers, low-contrast structural borders, and diffuse ambient light.

### Depth Architecture
- **Level 0 (Base Canvas):** Off-white base (`#F8FAFC`). Flat with no shadow.
- **Level 1 (Card & Content Blocks):** White surface (`#FFFFFF`) with a 1px perimeter border of `#E2E8F0` and an ambient glow shadow: `0px 4px 20px -2px rgba(15, 23, 42, 0.04)`.
- **Level 2 (Hovered Cards & Interactive Panels):** Subtle vertical shift (`translateY(-2px)`), retaining the 1px border (`#CBD5E1`), with shadow expanded to `0px 12px 28px -4px rgba(15, 23, 42, 0.08)`.
- **Level 3 (Dropdowns & Modals):** Crisp containment (`#FFFFFF`), 1px outline (`#E2E8F0`), with soft ambient occlusion: `0px 20px 32px -8px rgba(15, 23, 42, 0.12)`.
- **Scripture Callouts:** Recessed container (`#F1F5F9`) with an emerald or warm gold 3px left edge accent, with no outer drop shadow.

## Shapes

The geometry reflects approachability, fluidity, and modern collegiate aesthetics.

### Roundedness Hierarchy
- **Base Rounding (`rounded-md`, 0.5rem / 8px):** Input fields, inline tooltips, alerts, small buttons.
- **Medium Rounding (`rounded-lg`, 1rem / 16px):** Content containers, sub-panels, modal shells.
- **Signature Cards (`rounded-2xl`, 1.5rem / 24px):** Primary event modules, ministry profiles, testimony spotlights, devotional cards.
- **Full Pill (`rounded-full`, 9999px):** Status badges, topic chips, category filters, and primary hero action buttons.

## Components

### Buttons
- **Primary:** Deep slate navy (`#0F172A`) with crisp white text or vibrant gold (`#D97706`) with navy text. Height: 44px (mobile) to 48px (desktop). Border-radius: `rounded-full` for CTA heroes, `rounded-md` for transactional dashboard tasks. Hover transitions smoothly via background tint shift and subtle elevation lift.
- **Secondary / Ghost:** Clear transparent fill, 1.5px solid `#CBD5E1` outline, `#0F172A` text. Hover brings surface `#F1F5F9` with no geometric resizing.
- **Tertiary Link:** Inline typography with an animated 1.5px underline that expands from center-left on hover.

### Chips & Badges
- **Pill Badges:** Fully rounded (`rounded-full`), height 28px, horizontal padding `space-md`. 
- **Variants:**
  - *Community & Fellowship:* `#ECFDF5` background with `#047857` text.
  - *Worship & Gatherings:* `#FEF3C7` background with `#B45309` text.
  - *Campus Outreach / Neutral:* `#F1F5F9` background with `#334155` text.

### Cards
- **Base Structure:** White surface (`#FFFFFF`), `rounded-2xl` curvature, enclosed with a delicate 1px border (`#E2E8F0`).
- **Internal Padding:** `space-lg` to `space-xl`.
- **Interaction:** On hover, border transitions smoothly to `#CBD5E1` while the card elevates 2px with an expanded ambient shadow.

### Input Fields & Polished Forms
- **Fields:** Subtle `#F8FAFC` background that shifts to clean `#FFFFFF` on focus. Height 48px, radius `rounded-md`, border 1.5px `#E2E8F0`.
- **Focus State:** 2px ring in primary navy (`#0F172A`) or spiritual gold (`#D97706`), zero harsh blue defaults.
- **Floating Labels:** Smooth transition from centered placeholder (`14px`, `#64748B`) to scaled-down anchor (`11px`, `#0F172A`) atop the field boundary on focus.
- **Validation:** Emerald icons for field completion; clear crimson helper text with error indicator icon for invalid states.

### Scripture & Reflection Quote Modules
- Dedicated devotional container finished with a gentle `#F8FAFC` or `#FEF9EE` background.
- Bordered on the leading edge with a 3px accent stroke in Amber (`#F59E0B`) or Sage (`#059669`).
- Features italicized Merriweather typography paired with a clean metadata credit in Plus Jakarta Sans.

### Lists, Checkboxes & Radio Controls
- **List Rows:** Separated by soft divider lines (`#F1F5F9`), with hover background highlighting in `#F8FAFC`.
- **Selection Controls:** 20px custom-styled rounded elements (`rounded-sm` for checkboxes, `rounded-full` for radios). Unchecked state has a 1.5px `#CBD5E1` border; checked state fills with `#0F172A` or `#D97706` displaying a crisp white micro-glyph checkmark.