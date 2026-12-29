# agentry.space

Landing page for **Agentry** (`agentry.space`) — the unified space connecting AI agents, digital tools, and project subdomains, featuring a preview of the upcoming AI Tools Store.

## Design System — Style #04 (Soft Neumorphism · Extruded UI)

| Token | Value |
|---|---|
| Surface | `#E4EAF2` (Cool Alabaster) |
| Highlight | `#FFFFFF` |
| Shadow | `#ADB9CC` |
| Primary Text | `#2B394B` |
| Active Accent | `#4A6CF7` (Royal Blue) |
| Extruded Shadow | `-6px -6px 14px #FFFFFF, 6px 6px 14px #ADB9CC` |
| Inset Shadow | `inset -6px -6px 14px #FFFFFF, inset 6px 6px 14px #ADB9CC` |
| Radius (Cards / Buttons / Circles) | `22px` / `12px` / `50%` |
| Typography | `Tajawal` (AR/EN UI) + `Space Mono` (numbers, versions, subdomains) |
| Motion DNA | `160ms ease-out` tactile shadow inversion |

## Features

- Full Arabic (RTL) & English (LTR) switching with persistent preference.
- Accessible high-contrast `#4A6CF7` CTAs and explicit `:focus-visible` focus rings.
- Filterable ecosystem subdomain directory (`Live` / `Coming Soon`).
- Interactive AI Tools Store preview with concave email waitlist form.
- Zero external runtime dependencies — instant load on Cloudflare Pages.

## Local Preview

```bash
python3 -m http.server 8080
```
