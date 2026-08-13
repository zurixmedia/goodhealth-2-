# 12 — Patient Desktop Source Audit

## Source

`Patient's POV Desktop.svg`

## What the source establishes

The file is a wide storyboard containing multiple desktop screens/states. It establishes a complete patient-side desktop branch spanning authentication, onboarding, booking, appointments, analytics, subscriptions, payments, and profile.

## Screen/state sequence observed

1. Sign In
2. Create an account
3. Create an account — next step/date of birth
4. Forgot Password
5. Reset Password
6. Choose your plan
7. Choose your plan — alternate/selected state
8. Your plan / plan details
9. Add new member
10. Add new member — member list
11. Plan details / alternate plan state
12. Payment
13. Health-information questions
14. Account Created Successfully
15. Dashboard — populated
16. Dashboard — appointments populated/alternate state
17. Dashboard — empty upcoming appointments state
18. New Appointment Booking
19. Doctor selection / selection state
20. Booking success
21. Booking no-results state
22. Manage Your Appointments — populated
23. Choose Date / Choose Time
24. Your Upcoming Appointments
25. Manage Your Appointments — empty/history state
26. Your Activity Overview
27. Manage Subscription — no active subscription
28. Manage Subscription — Single Membership
29. Manage Subscription — Single Membership alternate/payment state
30. Manage Subscription — Family Membership
31. Manage Subscription — Family Membership/member management
32. Subscription — Payment History
33. Add Payment Method
34. Your Profile — populated/profile photo
35. Your Profile — no profile photo/partial completion
36. Payment Successful

## Important source-derived conclusion

The Patient Desktop is a **product branch with multiple states and workflows**, not 36 independent pages.

The architecture should therefore distinguish:

`Route → screen → state → transition`

rather than treating every storyboard frame as a unique route.

## Source limitations

The source does not by itself establish:
- backend API design
- database schema
- exact authorization rules
- exact appointment availability algorithm
- payment provider
- identity provider
- mobile patient implementation
- patient desktop URL structure
- admin workflow
