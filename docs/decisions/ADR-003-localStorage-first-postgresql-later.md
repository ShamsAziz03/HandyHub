# ADR-003: localStorage First, PostgreSQL Later

**Date:** 2026-12-25

**Status:** Accepted

**Decided by:** Product Owner: Shams Aziz

---

## Context

HandyHub needs to store customer and provider data. We need to decide how to store it in the first version.

---

## Decision

For now, data is stored in localStorage, not in a database. Later we will move to PostgreSQL in Docker. This first version is a demo on one browser only.

---

## Why

localStorage is the fastest way to build and test a first demo, because it needs no server or setup. Later we will move to PostgreSQL in Docker, so that customers and providers share the same data from different devices.

---

## Options We Rejected

- **PostgreSQL from the start:** Needs a backend and more setup time.
- **Keep data only in memory:** Data is lost when the page is refreshed.

---

## Consequences

### Positive

- Fast to build and test a working demo.
- No server or database setup needed initially.

### Negative

- Data stays in one browser, so this demo cannot connect a real customer and provider on different devices.
- We will need to change the data code later when moving to PostgreSQL.
