# STATUS.md

**Date:** 2026-12-25

---

## Done

- docs/PRODUCT.md (problem, users, North Star, glossary, out of scope)
- docs/ARCHITECTURE.md (tech stack, folder structure, booking state machine, data model)
- docs/decisions/ADR-001 (booking confirmation requires provider acceptance)
- docs/decisions/ADR-002 (24-hour cancellation policy)
- docs/decisions/ADR-003 (localStorage first, PostgreSQL later)
- specs/001-booking.md (user stories, business rules R1-R10, messages M1-M11, acceptance criteria AC1-AC13)
- tests/tests-001.md (14 test cases for booking, 2 nasty input tests)
- Frontend app (Vite, React, TypeScript, Tailwind CSS, React Router) with `auth`, `providers`, and `bookings` features using localStorage services
- Vitest automated tests T1-T14 passing (`npm test`) and production build passing (`npm run build`)

---

## In progress

None

---

## Next

1. Move to full stack and add BE code with Docker
2. Add a second spec (bonus)

---

## Blocked / waiting

None

---

## Open questions

- Should ratings and reviews be added in a later version?
- How will real authentication work with the backend?
