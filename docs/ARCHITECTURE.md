# ARCHITECTURE.md

## Overview

HandyHub is a React + TypeScript web application that connects customers with home service providers. This first version is a demo that runs in a single browser using localStorage for data storage.

**Related decisions:** ADR-003 (localStorage first, PostgreSQL later)

---

## Tech Stack

- **React** with **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS** (styling)
- **React Router** (routing and navigation)
- **localStorage** (data storage in this version; PostgreSQL in Docker later per ADR-003)

---

## Project Structure (Planned)

```
src/
  app/
    App.tsx
    router.tsx
    layout/
  features/
    auth/
      components/
      hooks/
      services/
      types.ts
      index.ts
    providers/
      components/
      hooks/
      services/
      types.ts
      index.ts
    bookings/
      components/
      hooks/
      services/
      types.ts
      index.ts
  shared/
    components/
    hooks/
    utils/
    types.ts
```

### Folder Rules

**Feature-based organization:** Everything related to one feature lives in that feature's folder.

Each feature contains:
- `components/` — React components for that feature
- `hooks/` — Custom React hooks
- `services/` — Data access and business logic
- `types.ts` — TypeScript types
- `index.ts` — Public API for the feature

**Import rules:**
- A feature imports from another feature **only through its `index.ts`**
- Components **never use localStorage directly**. They call services, so we can replace localStorage with an API later.

**shared/ folder:**
- Contains **only** things used by more than one feature
- If something is used by only one feature, it stays in that feature

---

## Features

### 1. auth/

Fake login system with two roles: **customer** and **provider**.

**Login flow:**
- User enters name and password (not validated, stored as-is)
- User picks a role: customer or provider
- Provider also picks services and areas

**Data stored:**
- Current user: `{ name, role, services[], areas[] }`
- No real authentication or password validation

### 2. providers/

Manage services, areas, and provider search.

**Services (version 1):**
- Plumbing
- Electrical
- Cleaning
- Painting
- AC maintenance

**Areas (version 1):**
- Jenin
- Nablus
- Tulkarm
- Tubas

**Customer flow:**
- Choose a service
- Choose an area
- See available providers (providers who offer that service in that area)

**Provider flow:**
- Create account with services and areas they offer

### 3. bookings/

Handle booking requests, confirmations, and cancellations.

See **Booking State Machine** below for details.

---

## Booking State Machine

A booking moves through these states based on the business rules in [specs/001-booking.md](../specs/001-booking.md).

### States

1. **pending** — Customer sent the request, waiting for provider to accept (R1)
2. **confirmed** — Provider accepted the request (R1)
3. **cancelled** — Customer cancelled, or system auto-cancelled (R4, R7, R8)
4. **closed** — Another request for the same time was accepted (R5, R6)

### State Transitions

```
pending → confirmed    (provider accepts, R1)
pending → cancelled    (customer cancels, R7, or system auto-cancels after 1 hour before appointment, R4)
pending → closed       (provider accepts another request for the same time, R5, R6)

confirmed → cancelled  (customer cancels 24+ hours before appointment, R8)
```

### Rules Applied by State

**When creating a booking:**
- Validate all required fields (R2: name, phone, address, problem)
- Validate name length (R9: 2-50 characters)
- Validate phone format (R10: 10 digits, starts with 05)
- Validate appointment time (R3: at least 2 hours from now)
- Check if provider has a confirmed booking at that time → reject with M6 (R5)
- Check if provider has a pending request at that time → warn with M9, allow to proceed (R5)

**When provider accepts:**
- Check expiry first: if 1 hour or less before appointment → auto-cancel with M5 (R4)
- Change status to confirmed (R1)
- Close all other pending requests for that provider at the same time with M6 (R6)

**When customer cancels:**
- If status is pending → cancel with M7 (R7)
- If status is confirmed and 24+ hours before appointment → cancel with M7 (R8)
- If status is confirmed and less than 24 hours before appointment → reject with M8 (R8)

**Expiry check (R4):**
- No background job in this version
- Check expiry in bookings service every time bookings are read
- Check before a provider accepts
- Re-check every minute while the app is open

---

## Data Storage

**Current version (ADR-003):** localStorage

All data is stored in the browser's localStorage. This means:
- Data stays in one browser only
- No connection between different users on different devices
- This is a demo only

**Future version (ADR-003):** PostgreSQL in Docker

We will replace localStorage with a backend API and PostgreSQL database.

### Data Structure

**Users:**
```typescript
{
  id: string
  name: string
  role: 'customer' | 'provider'
  services?: string[]  // only for providers
  areas?: string[]     // only for providers
}
```

**Bookings:**
```typescript
{
  id: string
  customerId: string
  providerId: string
  service: string
  area: string
  customerName: string
  customerPhone: string
  customerAddress: string
  problemDescription: string
  appointmentTime: Date
  status: 'pending' | 'confirmed' | 'cancelled' | 'closed'
  createdAt: Date
  updatedAt: Date
}
```

---

## How to Add a New Feature

1. Create a new folder in `src/features/<feature-name>/`
2. Add the required subfolders:
   - `components/` — UI components
   - `hooks/` — Custom hooks
   - `services/` — Business logic and data access
   - `types.ts` — TypeScript types
   - `index.ts` — Public exports
3. In `services/`, **never** use localStorage directly. Use a service function that can be replaced later.
4. Export only what other features need through `index.ts`
5. Import from other features only through their `index.ts`
6. Add routes to `app/router.tsx` if the feature needs pages

**Example service pattern:**

```typescript
// features/example/services/exampleService.ts
export const getExamples = (): Example[] => {
  const data = localStorage.getItem('examples')
  return data ? JSON.parse(data) : []
}

// Later, replace localStorage with API:
export const getExamples = async (): Promise<Example[]> => {
  const response = await fetch('/api/examples')
  return response.json()
}
```

---
