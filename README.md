# Krona

Randevuyu zanaat seviyesinde tutan, temalı bir randevu işletim arayüzü.

Krona is a UI-first appointment product for multiple verticals. **Klinik** (dentistry) and **Atelier** (barbershop) are complete industry skins — different type, radius, shadow, hours, and copy worlds — sharing the same Next.js screens.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run typecheck
npm run build
```

## Routes

| Path | Surface |
| --- | --- |
| `/` | Marketing / landing |
| `/book` | Customer app home |
| `/book/services` | Service catalog |
| `/book/staff` | Specialist picker |
| `/book/schedule` | Date & slot picker |
| `/book/confirm` | Booking confirmation |
| `/book/appointments` | Upcoming / past |
| `/book/notifications` | Alerts (incl. error simulation) |
| `/book/profile` | Profile, locale, theme |
| `/admin` | Operator overview |
| `/admin/calendar` | Day / week calendar |
| `/admin/bookings` | Status desk |
| `/admin/staff` | Staff management |
| `/admin/services` | Service menu |
| `/admin/customers` | Customer ledger |
| `/admin/settings` | Business, hours, theme |
| `/studio` | Token studio — how to add skins |

Theme query: `?theme=klinik` or `?theme=atelier` (aliases `dentist`, `barber`).

## Architecture

- Next.js App Router, TypeScript, Tailwind CSS v4
- Design tokens as CSS variables per `[data-theme]`
- Client mock store (no backend) with realistic Turkish data
- Bilingual copy (`tr` default, `en` from profile/settings)

See [docs/THEMES.md](docs/THEMES.md) to add a third vertical without rewriting screens.
