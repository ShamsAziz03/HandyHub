# Spec 001: Booking

**Decisions:** ADR-001, ADR-002

---

## North Star

A customer can send a booking request in a few minutes and always knows whether a provider has accepted it.

---

## User Stories

**As a customer, I want to** choose a service and an area, **so that** I can see which providers are available.

**As a customer, I want to** send a booking request with my details and the problem, **so that** the provider knows where to come and what to fix.

**As a customer, I want to** know whether my request was accepted, **so that** I know if someone is coming.

**As a customer, I want to** cancel a booking, **so that** I can change my plans.

**As a provider, I want to** see booking requests and accept one for each time, **so that** I only take jobs I can do.

---

## Business Rules

**R1:** A booking is confirmed only after the provider accepts it.

**R2:** A customer must provide name, phone, address and a problem description.

**R3:** The appointment must be at least 2 hours after the request is sent. Same-day booking is allowed.

**R4:** If the provider does not accept the request by 1 hour before the appointment, it is cancelled and the customer can book another provider.

**R5:** Several customers can request the same provider for the same time, but the provider can accept only one. A later customer is warned that the earlier request is likely to be accepted and advised to change the time now to avoid delay. They may keep the same time at their own risk.

**R6:** When the provider accepts one request, the other requests for that time are closed.

**R7:** A customer can cancel a pending request at any time.

**R8:** A customer can cancel a confirmed booking up to 24 hours before the appointment.

**R9:** The name must be 2 to 50 characters.

**R10:** The phone number must be 10 digits, start with 05, and contain digits only.

---

## Messages

**M1 (request sent):** "Your request was sent. Waiting for the provider to accept."

**M2 (accepted):** "Your booking is confirmed."

**M3 (missing field):** "Please fill in all required fields."

**M4 (time too soon):** "Please choose a time at least 2 hours from now."

**M5 (no answer):** "The provider did not answer. Your request was cancelled. You can book another provider."

**M6 (another request accepted):** "The provider is not available at this time."

**M7 (cancelled):** "Your booking was cancelled."

**M8 (too late to cancel):** "You cannot cancel less than 24 hours before the appointment."

**M9 (time already requested):** "Another customer already requested this time and will likely be accepted. Change your time now to avoid delay. If you keep this time, it is at your own risk."

**M10 (invalid name):** "Name must be 2 to 50 characters."

**M11 (invalid phone):** "Enter a 10-digit phone number starting with 05."

---

## Acceptance Criteria

**AC1 (R1, R2, R3):** Given all required fields are filled and the time is at least 2 hours away, when the customer sends the request, then it is pending and M1 is shown.

**AC2 (R1):** Given a pending request, when the provider accepts it, then it is confirmed and M2 is shown.

**AC3 (R2):** Given one required field is empty, when the customer sends the request, then it is not sent and M3 is shown.

**AC4 (R3):** Given the chosen time is less than 2 hours away, when the customer sends the request, then it is not sent and M4 is shown.

**AC5 (R4):** Given a pending request, when 1 hour is left before the appointment and the provider has not accepted, then it is cancelled and M5 is shown.

**AC6 (R5, R6):** Given two pending requests for the same provider and time, when the provider accepts one, then it is confirmed and the other is closed with M6.

**AC7 (R7):** Given a pending request, when the customer cancels it, then it is cancelled and M7 is shown.

**AC8 (R8):** Given a confirmed booking 24 hours or more away, when the customer cancels it, then it is cancelled and M7 is shown.

**AC9 (R8):** Given a confirmed booking less than 24 hours away, when the customer tries to cancel, then it stays confirmed and M8 is shown.

**AC10 (R5):** Given a provider already has a pending request for a time, when another customer chooses that time, then M9 is shown and the customer can change the time or keep it and send the request.

**AC11 (R5):** Given a provider has a confirmed booking for a time, when another customer chooses that time, then the request is not sent and M6 is shown.

**AC12 (R9):** Given a name shorter than 2 or longer than 50 characters, when the customer sends the request, then it is not sent and M10 is shown.

**AC13 (R10):** Given an invalid phone number, when the customer sends the request, then it is not sent and M11 is shown.

---

## Out of Scope

- Online payment
- Ratings and reviews
- Chat
- Mobile app
- Emergencies
