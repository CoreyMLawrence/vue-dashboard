# PlayMetrics-Inspired Youth Sports Org OS (Vue 3)

Interview-practice dashboard app that mirrors common product UI patterns from modern youth sports operations tools. Built with Vue 3, Vue Router, Pinia, and a lightweight mock data layer.

## Getting Started

```bash
npm install
npm run dev
```

Other scripts:

- `npm run build` / `npm run preview`
- `npm run test` (Vitest)
- `npm run lint`

## Roles & Routes

- Director: `/director/dashboard`
- Coach: `/coach/calendar`
- Parent/Player: `/parent/home`
- Shared modules: messages, forms, teams, registrations, payments, scheduling, settings
- Styleguide: `/styleguide`

Use `/login` to switch roles.

## Architecture

- `src/components/ui`: design system components
- `src/components/layout`: app shell (sidebar, top bar)
- `src/views`: route-level pages
- `src/stores`: Pinia stores (auth, org, teams, events, messages, forms, billing, ui)
- `src/mocks`: mock data + async API helpers
- `src/utils`: formatting helpers

## Notes

- All data is mock JSON with simulated async fetches.
- UI tokens live in `src/style.css` and power the entire design system.

