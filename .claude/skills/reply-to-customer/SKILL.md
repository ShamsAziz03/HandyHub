---
name: reply-to-customer
description: Reply to customer questions about bookings (confirmation, cancellation, expired requests). Reads PRODUCT.md, specs/001-booking.md and ADRs to find the right rules, then writes a short polite reply using exact messages where they fit. Lists rule IDs used. Never invents facts or promises.
---

# Reply to Customer

Use this skill when a customer asks about a booking, such as confirmation, cancellation, or an expired request.

## Steps

1. Read `docs/PRODUCT.md`, `specs/001-booking.md`, and all files in `docs/decisions/`.

2. Find the business rule (R) and message (M) that answer the customer's question.

3. Write a short, polite reply in simple English. Use the exact messages from `specs/001-booking.md` where they fit.

4. Below the reply, list the rule IDs and message IDs used (for internal reference, not for the customer).

5. If the files do not answer the question, say so and ask for clarification. Never invent facts, refunds, or promises that are not in the documentation.

## Example

**Customer question:** "Can I cancel my booking 12 hours before the appointment?"

**Reply:**

You cannot cancel less than 24 hours before the appointment. If you need to make changes, please contact us as soon as possible.

*Rules used: R8 (24-hour cancellation policy), M8*

---

**Customer question:** "Why was my booking cancelled?"

**Reply:**

Your booking may have been cancelled because the provider did not answer by 1 hour before the appointment. The provider did not answer. Your request was cancelled. You can book another provider.

*Rules used: R4 (auto-cancel if no answer 1 hour before), M5*
