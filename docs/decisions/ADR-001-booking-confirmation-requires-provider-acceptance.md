# ADR-001: Booking Confirmation Requires Provider Acceptance

**Date:** 2026-12-25

**Status:** Accepted

**Decided by:** Product Owner: Shams Aziz

---

## Context

HandyHub connects customers with home service providers. We need to decide when a booking is confirmed.

---

## Decision

A booking is confirmed only after the provider accepts it.

---

## Why

The provider may be busy or unable to come, even if listed as available. Requiring acceptance means the customer only gets a confirmed booking when someone has really agreed to come.

---

## Options We Rejected

- **Instant confirmation:** The provider's availability may not be up to date, and the customer could wait for someone who never comes.
- **Confirm by phone call:** The website would not know if the booking was confirmed.

---

## Consequences

### Positive

- Customers only get real confirmations from providers who have agreed to come.

### Negative

- The customer has to wait for a reply before the booking is confirmed.
