# 11 — Open Questions

This file intentionally records information that the supplied references do not establish.

## Product

1. What is the complete list of user roles?
2. Is there an Admin/Operations role?
3. Can one account have multiple roles?
4. What exactly does Book Now do when the visitor is not authenticated?
5. Are memberships required to book?
6. What are the final membership rules?
7. What are the authoritative prices? The landing design visually shows Single Membership at ₦4000/month and Family Membership at ₦3000/month; this should be confirmed rather than assumed as a business rule.
8. What hospitals/providers are supported?
9. How is doctor verification performed?
10. Who approves/rejects hospital association?

## Patient experience

11. What are the exact patient mobile screens?
12. What are the exact patient desktop screens?
13. What is the patient navigation model?
14. What patient data is editable?
15. What appointment actions can patients perform?
16. What patient communication/call capabilities exist?

## Doctor experience

17. What are the exact doctor desktop screens?
18. What are the exact doctor mobile navigation tabs?
19. Which patient fields are visible to doctors?
20. Can doctors modify patient information?
21. What are appointment cancellation/rescheduling rules?
22. What is the availability recurrence model?
23. What is the leave approval model?
24. What happens to appointments during leave?

## Clinical/communication

25. Are messages part of the clinical record?
26. Are prescriptions actually issued through the messaging UI?
27. Are calls recorded?
28. How long are call/message records retained?
29. What audit logging is required?

## Authentication/security

30. Which identity provider is used?
31. What social sign-in providers are supported? The doctor design visually shows Google, Apple, and Facebook options; confirm which are actually required.
32. Is MFA required?
33. What is the OTP expiry/resend policy?
34. What happens when hospital verification is rejected?
35. What is the account deletion/anonymization policy?

## Engineering

36. Web framework?
37. Mobile framework?
38. Backend framework?
39. Database?
40. File/object storage?
41. Video/calling provider?
42. Email/SMS provider?
43. Analytics?
44. Hosting/deployment?
45. Monitoring/error tracking?

## Design

46. What is the canonical font?
47. What are the exact design tokens?
48. What is the canonical icon set?
49. Which SVG/Figma file is the source of truth if implementation and exported SVG differ?

## Next required source material

To complete this architecture without guessing, the next references to ingest are:
- Doctor desktop POV
- Patient mobile POV
- Patient desktop POV
- Any admin/operations POV
- Any dedicated authentication/onboarding designs not already represented
- Any Figma/design-system source if available

## Remaining questions after all four POV references

The major POVs are now supplied. Remaining questions are implementation/business decisions: backend/API stack, database schema, payment provider/billing rules, identity provider/OTP, doctor verification, appointment lifecycle/cancellation/refunds, family-member account/access model, clinical-data retention/audit, messaging/call retention, exact navigation implementation, canonical font/icon/token source, and whether an admin/operations application exists. No separate admin POV was supplied.
