# 13 — Patient Mobile Source Audit

## Source
`Patient's POV Mobile (1).svg`

## Confirmed groups
- Welcome / Hello There
- Create account / Doctor vs Patient role selection
- Sign In
- Forgot Password / verification / Reset Password
- Patient plan selection
- Single Membership / Family-Friends Membership
- Your Plan / Add New Member
- Payment / Payment Successful
- Health-information questions
- Account Created Successfully
- Dashboard / upcoming appointments / notifications
- New Appointment Booking
- hospital/provider search and no-result state
- doctor selection
- date/time selection
- booking confirmation/success
- appointment history/empty state
- analytics/activity
- subscription management
- payment method/history
- profile/settings

## Key architecture finding
The source explicitly establishes a shared role selector with Doctor and Patient, followed by role-specific onboarding.

## Source limitation
The SVG establishes visual screens/states, not backend billing, availability, authorization, clinical-data, or account-relationship rules.