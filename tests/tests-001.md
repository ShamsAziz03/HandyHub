# Test Cases: Booking (Spec 001)

| ID | AC | Exact Input | Expected Result | Actual | Pass/Fail |
|---|---|---|---|---|---|
| T1 | AC1 | Name: "John Smith"<br>Phone: "0590000000"<br>Address: "10 Main St"<br>Problem: "Leaking tap"<br>Time: 3 hours from now | Request is pending. M1 shown: "Your request was sent. Waiting for the provider to accept." | | |
| T2 | AC2 | Pending request exists.<br>Provider clicks "Accept". | Booking is confirmed. M2 shown: "Your booking is confirmed." | | |
| T3 | AC3 **(nasty input)** | Name: ""<br>Phone: "0590000000"<br>Address: "10 Main St"<br>Problem: "Leaking tap"<br>Time: 3 hours from now | Request is not sent. M3 shown: "Please fill in all required fields." | | |
| T4 | AC4 | Name: "John Smith"<br>Phone: "0590000000"<br>Address: "10 Main St"<br>Problem: "Leaking tap"<br>Time: 1 hour from now | Request is not sent. M4 shown: "Please choose a time at least 2 hours from now." | | |
| T5 | AC5 | Pending request exists.<br>Current time reaches 1 hour before appointment.<br>Provider has not accepted. | Request is cancelled. M5 shown: "The provider did not answer. Your request was cancelled. You can book another provider." | | |
| T6 | AC6 | Customer A sends request for Monday 10am.<br>Customer B sends request for same provider, Monday 10am.<br>Provider accepts Customer A's request. | Customer A: booking confirmed, M2 shown.<br>Customer B: request closed, M6 shown: "The provider is not available at this time." | | |
| T7 | AC7 | Pending request exists.<br>Customer clicks "Cancel". | Request is cancelled. M7 shown: "Your booking was cancelled." | | |
| T8 | AC8 | Confirmed booking for Monday 10am.<br>Current time: Sunday 9am (25 hours before).<br>Customer clicks "Cancel". | Booking is cancelled. M7 shown: "Your booking was cancelled." | | |
| T9 | AC9 | Confirmed booking for Monday 10am.<br>Current time: Monday 9am (1 hour before).<br>Customer clicks "Cancel". | Booking stays confirmed. M8 shown: "You cannot cancel less than 24 hours before the appointment." | | |
| T10 | AC10 | Provider has pending request for Monday 10am.<br>Customer B chooses Monday 10am. | M9 shown: "Another customer already requested this time and will likely be accepted. Change your time now to avoid delay. If you keep this time, it is at your own risk."<br>Customer B can change time or keep it and send request. | | |
| T11 | AC11 | Provider has confirmed booking for Monday 10am.<br>Customer B chooses Monday 10am and tries to send request. | Request is not sent. M6 shown: "The provider is not available at this time." | | |
| T12 | AC4 **(nasty input)** | Name: "John Smith"<br>Phone: "0590000000"<br>Address: "10 Main St"<br>Problem: "Leaking tap"<br>Time: yesterday at 10am | Request is not sent. M4 shown: "Please choose a time at least 2 hours from now." | | |
| T13 | AC12 | Name: "A" repeated 51 times (51 characters)<br>Phone: "0590000000"<br>Address: "10 Main St"<br>Problem: "Leaking tap"<br>Time: 3 hours from now | Request is not sent. M10 shown: "Name must be 2 to 50 characters." | | |
| T14 | AC13 | Name: "John Smith"<br>Phone: "!@#$%^&*()"<br>Address: "10 Main St"<br>Problem: "Leaking tap"<br>Time: 3 hours from now | Request is not sent. M11 shown: "Enter a 10-digit phone number starting with 05." | | |
