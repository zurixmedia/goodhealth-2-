# Design Reference Coverage

## Purpose

Track reference coverage, architecture mapping, and implementation status.

## Coverage map

| Reference                   | Screen/state                                                          | Product role | Platform | Feature                                                      | Route          | Implementation status |
| --------------------------- | --------------------------------------------------------------------- | ------------ | -------- | ------------------------------------------------------------ | -------------- | --------------------- |
| Desktop Landing Page.svg    | Landing page, public website                                          | Public       | Web      | Landing / marketing                                          | `/`            | Reference available   |
| Doctor's POV Mobile (1).svg | Doctor mobile screens and states                                      | Doctor       | Mobile   | Dashboard, appointments, calendar, messaging, calls, profile | `/doctor/...`  | Reference available   |
| Doctor's POV Desktop.svg    | Doctor desktop branch                                                 | Doctor       | Desktop  | Doctor desktop shell and workflows                           | `/doctor/...`  | Reference available   |
| Patient's POV Mobile.svg    | Patient mobile onboarding, booking, subscriptions, profile            | Patient      | Mobile   | Onboarding, booking, subscriptions, profile                  | `/patient/...` | Reference available   |
| Patient's POV Desktop.svg   | Patient desktop dashboard, booking, analytics, subscriptions, profile | Patient      | Desktop  | Dashboard, appointments, analytics, subscriptions, profile   | `/patient/...` | Reference available   |

## Usage

- Update `Implementation status` as work progresses.
- Use `Architecture mapped` once the reference is linked to a confirmed feature or route.
- Use `Implemented` once the functionality exists.
- Use `Visually verified` once the implementation has been compared to the reference and verified.
- Use `Discrepancy found` if visual or structural differences remain.
- Use `Needs review` for ambiguous or incomplete mappings.
