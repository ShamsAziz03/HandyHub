# HandyHub

A website that connects customers with home service providers in their area.

---

## How to work on this project

1. **STOP before writing:** if a request is out of scope, or breaks an ADR or a booking rule, do not create or edit any file or draft. Reply only with the file and rule that block it, then ask if the decision should change.
2. **Read the docs first.** PRODUCT.md, ARCHITECTURE.md, and the spec explain what we are building and why.
3. **Follow the architecture.** Feature-based folders, components never use localStorage directly.
4. **Use the exact messages.** All user-facing text is in specs/001-booking.md (M1-M11).
5. **Write tests before marking done.** A feature is not finished until its tests pass.
6. **Ask if files don't answer it.** Never invent facts, rules, or promises.
7. **Update STATUS.md** when you finish something or get blocked.
8. **Keep it simple.** This is a demo. No real auth, no backend yet (ADR-003).

---

## Where to find things

| What                               | Where                                                                                                                                                      |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Problem, users, glossary           | [docs/PRODUCT.md](docs/PRODUCT.md)                                                                                                                         |
| **Why this exists (the problem)**  | [docs/PRODUCT.md](docs/PRODUCT.md) — The Problem section                                                                                                   |
| Tech stack, folders, state machine | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)                                                                                                               |
| Decision: booking confirmation     | [docs/decisions/ADR-001-booking-confirmation-requires-provider-acceptance.md](docs/decisions/ADR-001-booking-confirmation-requires-provider-acceptance.md) |
| Decision: cancellation policy      | [docs/decisions/ADR-002-24-hour-cancellation-policy.md](docs/decisions/ADR-002-24-hour-cancellation-policy.md)                                             |
| Decision: localStorage first       | [docs/decisions/ADR-003-localStorage-first-postgresql-later.md](docs/decisions/ADR-003-localStorage-first-postgresql-later.md)                             |
| Booking spec (rules, messages, AC) | [specs/001-booking.md](specs/001-booking.md)                                                                                                               |
| Test cases                         | [tests/tests-001.md](tests/tests-001.md)                                                                                                                   |
| Project status                     | [STATUS.md](STATUS.md)                                                                                                                                     |
| Skill: reply to customer           | [.claude/skills/reply-to-customer/SKILL.md](.claude/skills/reply-to-customer/SKILL.md)                                                                     |
| Evidence from initial review       | [EVIDENCE.md](EVIDENCE.md)                                                                                                                                 |

---

@STATUS.md
