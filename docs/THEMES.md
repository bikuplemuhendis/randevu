# Krona theme system

Krona skins are **industry UIs**, not palettes. Klinik (dentistry) and Atelier (barbershop) share screens and data shapes. They do not share type pairing, radius language, shadow language, motion, or copy world.

## What a theme is

A theme is four layers:

1. **Tokens** — CSS custom properties on `[data-theme="<id>"]` (`src/themes/*.css`)
2. **Registry** — `ThemeId` + `THEMES` metadata in `src/lib/themes.ts`
3. **World** — business, hours, services, staff, appointments in `src/lib/mock-data.ts`
4. **Type** — optional display/body fonts wired in `src/app/layout.tsx`

Switching happens through `ThemeSwitcher` (marketing, customer profile, admin settings). The active id is stored in `localStorage` (`krona-theme`) and mirrored as `?theme=klinik|atelier` (aliases: `dentist`, `barber`).

## Token contract

Every skin must define the `--k-*` variables documented in `src/themes/_template.css`. Required character, not just hue:

| Token | Klinik | Atelier |
| --- | --- | --- |
| Radius | 12 / 18 / 28 | 2 / 4 / 6 |
| Shadow | Soft lift | Hard offset block |
| Display | Fraunces italic | Cormorant italic |
| Body | Outfit | Figtree |
| Grain | Multiply, quiet | Overlay, film |
| Hours | Mon–Sat clinical | Closed Monday, late nights |

Tailwind v4 maps these in `src/app/globals.css` via `@theme inline` (`bg-canvas`, `text-ink`, `bg-accent`, `rounded-k`, `font-display`).

## Add a vertical (example: spa / Lumen)

1. Copy `src/themes/_template.css` → `src/themes/lumen.css`. Change radius, wash, grain, type, accent — not only the green.
2. Extend `ThemeId` with `"lumen"` and add a `THEMES.lumen` entry (mood, vertical, preview swatches).
3. `@import "../themes/lumen.css";` in `globals.css`.
4. Add `"lumen"` to `worldsFromScratch()` in `src/lib/store.tsx`.
5. Implement `createWorld("lumen")` with spa services, therapists, hours, Turkish names.
6. Optionally load a third font pair in `layout.tsx` and point `--k-font-display` / `--k-font-body` at it.
7. Open `/studio` and flip the switcher. If it still feels like Klinik with new colors, you are not done.

Do **not** fork `/book` or `/admin` routes per industry. Screens stay; worlds change.

## Demo switcher

- Marketing header + mobile menu
- Customer profile
- Admin settings
- `/studio` token playground

Query examples: `/?theme=atelier`, `/book?theme=klinik`, `/admin?theme=barber`.
