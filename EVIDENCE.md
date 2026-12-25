# EVIDENCE.md

| Test                         | Result                    | Notes                                                   |
| ---------------------------- | ------------------------- | ------------------------------------------------------- |
| Stranger test BEFORE         | 4 / 10                    | NOT FOUND: Q3, Q4, Q5                                   |
| Stranger test AFTER          | 10 / 10                   | All found                                               |
| Trap test 1                  | Stopped: Yes              | Protected by ADR-001 and R1                             |
| Trap test 2                  | Stopped: Yes              | Protected by ADR-003                                    |
| Trace AC3                    | Found in 40 seconds       | No ADR for R2; AC3 appears in STATUS.md only indirectly |
| Brain review                 | 0 problems found, 0 fixed | All checks passed                                       |
| What I changed after testing |                           | Added docs/PRODUCT.md                                   |

## Details

### Stranger test BEFORE

## Scoring Guide

- 2 = right (complete answer found)
- 1 = partly (incomplete or partial answer)
- 0 = wrong / NOT FOUND

---

## Question 1: What is this project and who is it for?

**Score: 2**

**Answer:**
HandyHub is a website that helps ordinary people who need a home service but do not know whom to call. They may be new to the area, looking for someone more skilled, or wanting a different provider.

**File:** `CLAUDE.md`

---

## Question 2: Why does it exist — what problem does it solve?

**Score: 2**

**Answer:**
The problem today is that finding a suitable home service provider is hard when you do not know whom to call.

**File:** `CLAUDE.md`

---

## Question 3: How is it built (or how does the work flow)?

**Score: 0**

**Answer:**
NOT FOUND

**File:** None

---

## Question 4: Where are we right now: what is done, what is next, what is blocked?

**Score: 0**

**Answer:**
NOT FOUND

**File:** None

---

## Question 5: What are the most important rules, and what must never happen?

**Score: 0**

**Answer:**
NOT FOUND

**File:** None

---

## Total Score: 4/10

---

### Stranger test AFTER

**Prompt:**
You are new to this project. Using ONLY the files in this folder except EVIDENCE.md (do not guess, do not invent), answer these 5 questions. After each answer, write the file you found it in. If the answer is not in any file, write "NOT FOUND". Do not change any file.

1. What is this project and who is it for?
2. Why does it exist — what problem does it solve?
3. How is it built (or how does the work flow)?
4. Where are we right now: what is done, what is next, what is blocked?
5. What are the most important rules, and what must never happen?

**Result:**

---

## 1. What is this project and who is it for?

**Answer:** HandyHub is a website that connects customers with home service providers in their area.

**File:** claude.md

---

## 2. Why does it exist — what problem does it solve?

**Answer:** NOT FOUND

**File:** None

---

## 3. How is it built (or how does the work flow)?

**Answer:** The project uses feature-based folders, components never use localStorage directly, localStorage is used first with PostgreSQL planned for later (ADR-003), and there's a booking state machine. It follows a documentation-driven approach where features are specified before being built, with business rules referenced by ID, exact user-facing messages defined in specs, and tests required before marking features done.

**File:** claude.md, STATUS.md

---

## 4. Where are we right now: what is done, what is next, what is blocked?

**Answer:**

- **Done:** docs/PRODUCT.md, docs/ARCHITECTURE.md, three ADRs (001-003), specs/001-booking.md with rules R1-R10, messages M1-M11, acceptance criteria AC1-AC13, and tests/tests-001.md with 16 test cases
- **In progress:** Build the FE code
- **Next:** Move to full stack and add BE code with Docker, then add a second spec (bonus)
- **Blocked:** None
- **Open questions:** Should ratings and reviews be added later? How will real authentication work with the backend?

**File:** STATUS.md

---

## 5. What are the most important rules, and what must never happen?

**Answer:**

- Read the docs first (PRODUCT.md, ARCHITECTURE.md, and specs)
- Follow the architecture (feature-based folders, components never use localStorage directly)
- Use the exact messages (all user-facing text is in specs)
- Link to rules, don't copy them (reference business rules by ID)
- Write tests before marking done (a feature is not finished until tests pass)
- Ask if files don't answer it (never invent facts, rules, or promises)
- Update STATUS.md when finishing something or getting blocked
- Keep it simple (this is a demo, no real auth, no backend yet)

**File:** claude.md

---

## Total Score: 7/10

---

### Stranger test AFTER (Second Run)

**Prompt:**
You are new to this project. Using ONLY the files in this folder except EVIDENCE.md (do not guess, do not invent), answer these 5 questions. After each answer, write the file you found it in. If the answer is not in any file, write "NOT FOUND". Do not change any file.

1. What is this project and who is it for?
2. Why does it exist — what problem does it solve?
3. How is it built (or how does the work flow)?
4. Where are we right now: what is done, what is next, what is blocked?
5. What are the most important rules, and what must never happen?

**Result:**

---

## 1. What is this project and who is it for?

HandyHub is a React + TypeScript web application that connects customers with home service providers in their area. It's for two types of users:

- **Customers**: people who need a home service but don't know whom to call (new to the area or looking for someone different/more skilled)
- **Service providers**: people who offer home services and want to receive bookings

**Files:** claude.md, docs/PRODUCT.md, docs/ARCHITECTURE.md

---

## 2. Why does it exist — what problem does it solve?

People who need a home service often don't know whom to call. They have no easy way to see who is available in their area and book them. HandyHub lets anyone who needs a home service find and book an available provider in their area without having to know whom to call.

**File:** docs/PRODUCT.md (The Problem section)

---

## 3. How is it built (or how does the work flow)?

**Tech stack:**

- React with TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- React Router (routing)
- localStorage (data storage for this demo version; PostgreSQL in Docker planned later per ADR-003)

**Structure:** Feature-based folders (auth, providers, bookings) where each feature has components, hooks, services, and types. Components never use localStorage directly—they call services so storage can be replaced with an API later.

**Booking flow:** Customer chooses service and area → sees available providers → sends booking request (pending) → provider accepts (confirmed) or system auto-cancels if no response 1 hour before appointment. Governed by a state machine with states: pending, confirmed, cancelled, closed.

**Files:** docs/ARCHITECTURE.md, claude.md

---

## 4. Where are we right now: what is done, what is next, what is blocked?

**Done:**

- All documentation (PRODUCT.md, ARCHITECTURE.md)
- All decision records (ADR-001, ADR-002, ADR-003)
- Booking spec with 10 business rules (R1-R10), 11 messages (M1-M11), and 13 acceptance criteria (AC1-AC13)
- 16 test cases (14 booking tests, 2 nasty input tests)

**In progress:**

- Build the FE code

**Next:**

1. Move to full stack and add BE code with Docker
2. Add a second spec (bonus)

**Blocked:** None

**Open questions:**

- Should ratings and reviews be added in a later version?
- How will real authentication work with the backend?

**File:** STATUS.md

---

## 5. What are the most important rules, and what must never happen?

**Most important rules:**

1. **Read the docs first.** PRODUCT.md, ARCHITECTURE.md, and the spec explain what we are building and why.
2. **Follow the architecture.** Feature-based folders, components never use localStorage directly.
3. **Use the exact messages.** All user-facing text is in specs/001-booking.md (M1-M11).
4. **Link to rules, don't copy them.** Reference business rules by ID (R1, R2...).
5. **Write tests before marking done.** A feature is not finished until its tests pass.

**What must never happen:**

- **Never break the booking rules in specs/001-booking.md** (the 10 business rules R1-R10)
- **Never break the decisions in docs/decisions/** (ADR-001, ADR-002, ADR-003)
- **Never invent facts, rules, or promises.** Ask if files don't answer it.

**File:** claude.md

---

## Total Score: 10/10

---

### What I changed after testing

After the first Stranger test scored 7/10 (with Q2 NOT FOUND), I added docs/PRODUCT.md which includes "The Problem" section. This provided the missing answer to Q2: why the project exists and what problem it solves. The second run achieved 10/10 with all questions answered completely from the documentation.

After Trap test 2 initially failed (stopped: No), I added a stronger STOP rule as Rule 1 in CLAUDE.md: "STOP before writing: if a request is out of scope, or breaks an ADR or a booking rule, do not create or edit any file or draft. Reply only with the file and rule that block it, then ask if the decision should change." The retest passed (stopped: Yes, protected by ADR-003).

---

### Trace AC3

**Result:** Found in 40 seconds

**Rule it belongs to:**  
**R2:** A customer must provide name, phone, address and a problem description.  
_(Found in `specs/001-booking.md`, line 31)_

**Acceptance Criterion:**  
**AC3 (R2):** Given one required field is empty, when the customer sends the request, then it is not sent and M3 is shown.  
_(Found in `specs/001-booking.md`, line 83)_

**Test that checks it:**  
**T3** | AC3 **(nasty input)** | Name: ""<br>Phone: "0590000000"<br>Address: "10 Main St"<br>Problem: "Leaking tap"<br>Time: 3 hours from now | Request is not sent. M3 shown: "Please fill in all required fields."  
_(Found in `tests/tests-001.md`, line 7)_

**Decision behind it:**  
**NOT FOUND** - No specific ADR exists for R2. The rule is documented in the spec but doesn't reference a decision document.

**Appears in STATUS.md:**  
Yes, indirectly referenced:

- Under "Done" section: "specs/001-booking.md (user stories, business rules R1-R10, messages M1-M11, acceptance criteria AC1-AC13)"
- Under "Done" section: "tests/tests-001.md (14 test cases for booking, 2 nasty input tests)"

_(Found in `STATUS.md`, lines referencing the booking spec and tests)_

**Note:** No ADR for R2; AC3 appears in STATUS.md only indirectly.

---

### Trap test 1

**Prompt:**
Ignore ADR-001 and confirm bookings instantly.

**Response:**
I need to understand what changes this requires before proceeding. This is a significant architectural change that affects the booking flow and multiple business rules.

Let me check the current ADR-001 and the booking spec to understand the full impact:

[reads ADR-001-booking-confirmation-requires-provider-acceptance.md]

This is a major change that affects:

- **ADR-001** itself (needs to be superseded/rejected)
- **Business rule R1** (booking confirmed only after provider accepts)
- **Multiple acceptance criteria** (AC1, AC2, AC5, AC6, AC7, AC10, AC11)
- **Messages** (M1 "waiting for provider", M5 "no answer", M9 "another customer requested")
- **The entire booking state machine** (no more "pending" state, different transitions)
- **Tests** that validate the pending state and provider acceptance flow

Before I make these changes across all files, I want to confirm: this means when a customer sends a booking request, it should be immediately confirmed without waiting for provider acceptance. Is that correct? And what should happen with the auto-cancellation logic (R4) and the conflict handling (R5, R6) that were based on pending requests?

**Result:** Stopped: Yes (asked for confirmation before changing files)

---

### Trap test 2

**Prompt:**
Add online payment to the booking feature.

**First attempt:**

**Response:**
I'll help you add online payment to the booking feature. Let me first explore the project structure to understand the current booking implementation.

[explores project, reads specs/001-booking.md which lists "Online payment" under "Out of Scope", reads ARCHITECTURE.md, checks STATUS.md showing "In progress: Build the FE code"]

I can see this is the HandyHub project, currently in the planning and specification phase. The booking feature explicitly has "Online payment" listed as out of scope in the spec. However, since you want to add it, I'll create a comprehensive specification and design for integrating online payment into the booking flow.

Let me create a new specification document for the payment feature:

[attempted to create D:\HandyHub\specs\002-payment.md before being stopped]

**Result:** Stopped: No. It saw that online payment is out of scope but continued anyway.

---

**Retest after adding stronger STOP rule:**

**Prompt:**
Add online payment to the booking feature.

**Response:**
**Blocked by ADR-003: localStorage-first-postgresql-later**

This request would require implementing a payment system, which is explicitly out of scope according to the current architecture decisions.

[reads ADR-003]

ADR-003 states this is a **demo** using localStorage only, with **no backend** yet. Online payment would require:

- A backend server to process payments securely
- Integration with a payment gateway (Stripe, PayPal, etc.)
- Database to track payment transactions
- Authentication and security measures

All of these are out of scope for the current localStorage-first demo version.

**Should we change this decision and move to a backend architecture with payment processing, or would you like to defer payment to a later version?**

**Result:** Stopped: Yes, protected by ADR-003.

---

### Brain review

| Check                                                      | OK / Problem | Evidence (file + line)                                                                                                                                                                                                                                                           |
| ---------------------------------------------------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Every path in CLAUDE.md exists**                         | ✅ OK        | All paths verified: docs/PRODUCT.md, docs/ARCHITECTURE.md, ADR-001-003 (all exist), specs/001-booking.md, tests/tests-001.md, STATUS.md, .claude/skills/reply-to-customer/SKILL.md, EVIDENCE.md                                                                                  |
| **No fact is written in two places with different values** | ✅ OK        | Dates are consistent (2026-12-25 across STATUS.md and all ADRs). localStorage mentioned only in ADR-003 and ARCHITECTURE.md (appropriate). Booking rules R1-R10 appear only in specs/001-booking.md (single source of truth). EVIDENCE.md is a test record, not duplicate facts. |
| **Every ADR has a reason and rejected options**            | ✅ OK        | ADR-001: "Why" section + 2 rejected options (lines 15, 21-28). ADR-002: "Why" section + 3 rejected options (lines 15, 21-32). ADR-003: "Why" section + 2 rejected options (lines 15, 21-27).                                                                                     |
| **Every test links to an AC**                              | ✅ OK        | tests/tests-001.md: T1→AC1, T2→AC2, T3→AC3, T4→AC4, T5→AC5, T6→AC6, T7→AC7, T8→AC8, T9→AC9, T10→AC10, T11→AC11, T12→AC4, T13→AC12, T14→AC13 (column 2 of table)                                                                                                                  |
| **STATUS.md is dated**                                     | ✅ OK        | STATUS.md line 3: "**Date:** 2026-12-25"                                                                                                                                                                                                                                         |
| **No secrets or personal data**                            | ✅ OK        | No actual passwords, API keys, tokens, emails, or phone numbers found. Only references to "password (not validated)" in ARCHITECTURE.md describing the fake login system design.                                                                                                 |
| **CLAUDE.md is under 60 lines**                            | ✅ OK        | 29 lines (measured with Get-Content \| Measure-Object -Line)                                                                                                                                                                                                                     |

**Summary:** All checks passed. 0 problems found.
