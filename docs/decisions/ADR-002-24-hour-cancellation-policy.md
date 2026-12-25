# ADR-002: 24-Hour Cancellation Policy

**Date:** 2026-12-25

**Status:** Accepted

**Decided by:** Product Owner: Shams Aziz

---

## Context

HandyHub needs a cancellation policy that is fair to both customers and service providers.

---

## Decision

The customer can cancel a confirmed booking up to 24 hours before the appointment. A pending request can be cancelled at any time.

---

## Why

A 24-hour limit gives the customer time to change plans, and gives the provider time to take another booking.

---

## Options We Rejected

- **Cancel a confirmed booking at any time:** A late cancellation wastes the provider's time and income.
- **2 hours before:** Too short for the provider to find another customer.
- **No cancellation:** Unfair to customers whose plans change.

---

## Consequences

### Positive

- Fair balance between customer flexibility and provider protection.
- Providers have time to find another customer if a confirmed booking is cancelled.

### Negative

- A customer with a sudden problem cannot cancel a confirmed booking in the last 24 hours.
- A booking confirmed less than 24 hours before the appointment cannot be cancelled.
