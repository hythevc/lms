<!--
  SPDX-License-Identifier: AGPL-3.0-or-later

  Copyright (C) 2026 Sales Tools Academy contributors

  This file is part of a fork of Frappe Learning
  (https://github.com/frappe/lms), licensed under AGPL-3.0-or-later.
  Upstream copyright and attribution notices remain intact.
-->

# Sales Tools Academy brand tokens

STA has no published brand guide yet. This overlay proposes a **clean white,
professional B2B sales-education** palette and maps it onto the CSS variables
frappe-ui already exposes. Change a `--sta-*` name in
`frontend/src/styles/sta-brand-tokens.css` — do not restyle components.

## How frappe-ui theming works

frappe-ui 1.0 (`frappe-ui/tailwind/plugin.js`) injects every semantic token as
a CSS custom property:

| Selector | Source |
| --- | --- |
| `:root` | `cssVariables.light` (`frappe-ui/tailwind/tokens`) |
| `[data-theme="dark"]` | `cssVariables.dark` |

Tailwind utilities consume those variables:

- `bg-surface-base` → `background-color: var(--surface-base)`
- `text-ink-gray-8` → `color: var(--ink-gray-8)`
- `border-outline-gray-2` → `border-color: var(--outline-gray-2)`
- `rounded-4` → `border-radius: var(--radius-4)`
- `shadow-md` → `box-shadow: var(--elevation-md)`
- `:focus-visible` → `outline: var(--focus-outline-default)`

The LMS already loads that stylesheet from `frontend/src/index.css`
(`@import 'frappe-ui/style.css'`). STA adds **one** later import in
`frontend/src/main.js`:

```js
import './index.css'
import './styles/sta-brand-tokens.css'
```

Same specificity, later source. No upstream Vue/Python/CSS files are edited
beyond that hook.

Type is the exception: frappe-ui compiles font sizes into utility classes
(`text-base` → `font-size: 14px`), not CSS variables. The overlay remaps those
utilities onto `--sta-text-*` / `--sta-leading-*` / `--sta-weight-*`. Font
family is set on `html` because frappe-ui hard-codes `InterVar` there.

## Typeface

**Inter Variable** (SIL Open Font License 1.1), already bundled by frappe-ui as
`InterVar`. STA reuses that file — no extra download, no third-party
trademark.

## Light-theme STA tokens

| Token | Value | Role |
| --- | --- | --- |
| `--sta-primary` | `#0E5A4A` | Confident teal. 8.14:1 on white (AA body). |
| `--sta-primary-hover` | `#0C4C3F` | Hover / pressed primary |
| `--sta-primary-strong` | `#083229` | Strongest primary |
| `--sta-primary-soft` | `#BCD1CC` | Tinted fill |
| `--sta-primary-muted` | `#D8E5E2` | Soft fill |
| `--sta-primary-wash` | `#ECF2F1` | Wash / selected row |
| `--sta-on-primary` | `#FFFFFF` | Ink on a primary fill (8.14:1) |
| `--sta-surface-base` | `#FFFFFF` | Page canvas |
| `--sta-surface-muted` | `#F5F7F6` | Sidebar, zebra, chips |
| `--sta-surface-subtle` | `#EEF1F0` | Input / hover |
| `--sta-surface-sunken` | `#E4E9E7` | Well / inset |
| `--sta-surface-strong` | `#101816` | Inverted fill |
| `--sta-surface-sidebar` | `#F3F7F5` | App sidebar |
| `--sta-ink-strong` | `#0E1614` | Headings (18.4:1) |
| `--sta-ink-body` | `#15201C` | Body (16.7:1) |
| `--sta-ink-secondary` | `#2F403B` | Secondary (11.0:1) |
| `--sta-ink-muted` | `#3F534D` | Captions (8.2:1, was 4.18) |
| `--sta-ink-subtle` | `#5A7069` | Hints (5.3:1, was 2.85) |
| `--sta-ink-faint` | `#8A9C96` | Disabled |
| `--sta-ink-inverse` | `#FFFFFF` | Ink on inverted surfaces |
| `--sta-border-subtle` | `#E4E9E7` | Hairline |
| `--sta-border` | `#D3DAD7` | Default border |
| `--sta-border-strong` | `#A8B5B0` | Strong border |
| `--sta-danger` | `#B42318` | Error |
| `--sta-success` | `#067647` | Success |
| `--sta-warning` | `#B54708` | Warning |
| `--sta-font-sans` | `InterVar, Inter, ui-sans-serif, system-ui, sans-serif` | UI sans |
| `--sta-weight-regular` | `420` | Inter's optical regular |
| `--sta-weight-medium` | `500` | Medium |
| `--sta-weight-semibold` | `600` | Semibold |
| `--sta-weight-bold` | `700` | Bold |
| `--sta-leading-tight` | `1.4` | Chrome (was 1.35) |
| `--sta-leading-body` | `1.55` | Body (was 1.5) |
| `--sta-text-base` | `14px` | Default UI size |
| `--sta-radius-4` | `6px` | Default control (was 8px) |
| `--sta-radius-5` | `8px` | Cards (was 10px) |

Dark-theme values live on `[data-theme='dark']` in the same file. Primary
becomes `#4EC4AB` (8.3:1 on `#121918`).

## Mapping onto frappe-ui variables

### Colour — surfaces

| frappe-ui variable | STA token |
| --- | --- |
| `--surface-base` | `--sta-surface-base` |
| `--surface-gray-1` | `--sta-surface-muted` |
| `--surface-gray-2` | `--sta-surface-subtle` |
| `--surface-gray-3` | `--sta-surface-sunken` |
| `--surface-gray-4` | `--sta-border` |
| `--surface-gray-5` | `--sta-border-strong` |
| `--surface-gray-6` | `--sta-ink-subtle` |
| `--surface-gray-7` | `--sta-ink-muted` |
| `--surface-gray-8` | `--sta-ink-secondary` |
| `--surface-gray-9` | `--sta-ink-body` |
| `--surface-gray-10` | `--sta-surface-strong` |
| `--surface-sidebar` | `--sta-surface-sidebar` |
| `--surface-elevation-1/2/3` | `--sta-surface-base` |
| `--surface-blue-1` … `--surface-blue-10` | primary wash → strong |
| `--surface-teal-1` … `--surface-teal-10` | same primary ramp |
| `--surface-red-1` | `--sta-danger-soft` |
| `--surface-green-1` | `--sta-success-soft` |
| `--surface-amber-1` | `--sta-warning-soft` |

`--surface-alpha-*` uses `color-mix` of the matching surface token.

Red / green / amber / violet / yellow / orange / cyan / purple / pink ramps
that are **not** listed keep frappe-ui's defaults (status colour, course tints).

### Colour — text

| frappe-ui variable | STA token |
| --- | --- |
| `--ink-base` | `--sta-ink-inverse` |
| `--ink-gray-1` | `--sta-surface-sunken` |
| `--ink-gray-2` | `--sta-border` |
| `--ink-gray-3` | `--sta-border-strong` |
| `--ink-gray-4` | `--sta-ink-subtle` |
| `--ink-gray-5` | `--sta-ink-muted` |
| `--ink-gray-6`, `--ink-gray-7` | `--sta-ink-secondary` |
| `--ink-gray-8` | `--sta-ink-body` |
| `--ink-gray-9` | `--sta-ink-strong` |
| `--ink-blue-4` … `--ink-blue-9` | `--sta-primary` → `--sta-primary-strong` |
| `--ink-blue-link` | `--sta-primary` |
| `--ink-teal-*` | same primary ramp |
| `--ink-red-5/6` | `--sta-danger` |
| `--ink-green-5/6` | `--sta-success` |
| `--ink-amber-5/6` | `--sta-warning` |

### Colour — borders

| frappe-ui variable | STA token |
| --- | --- |
| `--outline-gray-1` | `--sta-border-subtle` |
| `--outline-gray-2` | `--sta-border` |
| `--outline-gray-3` | `--sta-border-strong` |
| `--outline-blue-*`, `--outline-teal-*` | primary ramp |
| `--outline-elevation-1/2` | `--sta-border-subtle` / `--sta-border` |
| `--focus-outline-default` | 2px (3px dark) mix of `--sta-primary` |
| `--focus-outline-blue` | mix of `--sta-primary` |
| `--focus-outline-red/green/amber` | mix of the matching state token |

### Type

| What the frontend consumes | STA token |
| --- | --- |
| `html { font-family }` | `--sta-font-sans` |
| `.text-base` / `.text-p-base` `font-size` | `--sta-text-base` |
| `.text-*` `line-height` (chrome) | `--sta-leading-tight` |
| `.text-p-*` and bare `p` `line-height` | `--sta-leading-body` |
| `.text-base` `font-weight` | `--sta-weight-regular` |
| `.text-base-medium` | `--sta-weight-medium` |
| `.text-base-semibold` | `--sta-weight-semibold` |
| `.text-base-bold` | `--sta-weight-bold` |

`--sta-text-2xs` … `--sta-text-12xl` cover the rest of frappe-ui's size scale.

### Radii and shadows

| frappe-ui variable | STA token / value |
| --- | --- |
| `--radius-0` … `--radius-9`, `--radius-full`, `--radius-none` | `--sta-radius-*` |
| `--elevation-sm` … `--elevation-2xl` | soft stacks of `--sta-ink-strong` at 6–10% |

## What this file does not change

- Upstream Vue components, Python templates, or `index.css` (beyond the
  `main.js` import).
- The signup-select bundle (`frontend/src/signup-select.js`) — a separate
  Vite entry. Wire the same stylesheet there if that form needs STA colours.
- Course colour tints other than blue/teal (`course-gradient-red`, etc.).
