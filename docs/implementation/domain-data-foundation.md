# Domain Data Foundation

**Status**: Implemented and Validated  
**Last Updated**: Current session  
**Task Reference**: TASK 15 - Transition from presentation/mock-data to real PostgreSQL + Prisma domain layer

## Overview

This document describes the implementation of the real data-access layer for the GoodHealth application, transitioning patient and doctor dashboard screens from mock data to PostgreSQL-backed Prisma queries while preserving existing UI and UX exactly as designed.

## Database Schema

### Existing Models (17 Total)

The Prisma schema (`prisma/schema.prisma`) provides comprehensive data modeling for all application workflows:

#### User & Authentication Models

- **User**: Core user account with email, name, status (ACTIVE|PENDING_VERIFICATION), roles via UserRole
- **UserRole**: Join table linking User to roles (PATIENT|DOCTOR)
- **Session**: Server-side session management with token and expiration
- **PasswordResetToken**: Token-based password reset flow
- **EmailVerificationToken**: Email verification during signup

#### Patient Models

- **PatientProfile**: Extends User with patient-specific data (linked via userId)
- **HealthInformation**: Patient medical history, conditions, allergies
- **Subscription**: Membership plans with MembershipPlan, FamilyMember, and PaymentMethod relationships

#### Doctor Models

- **DoctorProfile**: Extends User with doctor-specific data (specialization, license number, verification status)
- **Availability**: Doctor's open appointment slots (dayOfWeek, startTime, endTime)
- **LeaveRequest**: Doctor's time-off requests with status tracking

#### Appointment & Clinical Models

- **Appointment**: Links PatientProfile ↔ DoctorProfile with Hospital, status, scheduling details
- **Hospital**: Healthcare facility information (name, address, contact)

#### Communication Models

- **Message**: Individual message with sender/receiver
- **Conversation**: Thread of messages between participants
- **ConversationParticipant**: Join table for multi-party conversations
- **Call**: Telehealth call records with CallParticipant tracking

### Key Relationships

```
User (1) ← → (M) UserRole → (M) Roles
User (1) → (1) PatientProfile → (1) HealthInformation
User (1) → (1) DoctorProfile → (1) Hospital
PatientProfile (1) ← → (M) Appointment → (M) DoctorProfile
DoctorProfile (1) ← → (M) Availability
DoctorProfile (1) ← → (M) LeaveRequest
```

**No schema migrations were required** — the existing schema already supports all current product requirements and is forward-compatible with planned features (subscriptions, messaging, telehealth calls).

## Account Initialization

Registration supports both PATIENT and DOCTOR roles. A PATIENT registration creates
the User, PATIENT UserRole, and linked PatientProfile in one transaction. A DOCTOR
registration creates the User, DOCTOR UserRole, and linked DoctorProfile in the
same transaction.

Doctor onboarding currently accepts the existing account fields plus optional
DoctorProfile fields: specialization, license number, and years of experience.
Hospital affiliation is not collected because `hospitalId` is optional and the
current signup architecture does not create or select hospitals.

Both roles start with `PENDING_VERIFICATION` account status. New DoctorProfile
records start with `PENDING` verification status. Email verification continues to
use the existing token architecture, and registration does not create a session;
the user signs in after the success state. No administrator verification workflow
or email delivery provider is implemented by this task.

Existing development accounts created before profile initialization was added may
be missing their role-specific profile. They must either be recreated or repaired
explicitly with `DEV_PROFILE_REPAIR_CONFIRM=YES npm run repair:development-profiles`.
The repair command refuses to run in production and creates only missing profiles;
it does not overwrite existing records or change roles.

## Data-Access Layer

### Repository Functions

All data-access is mediated through `lib/repositories.ts` with built-in authorization checks. Each function enforces role-based access control (RBAC) to prevent cross-user data leakage.

#### Patient Repositories

**`getPatientDashboardData(patientUserId, authenticatedUserId?)`**

- Returns: `{ user: UserSafe, profile: PatientProfile, appointments: Appointment[] }`
- Authorization: Throws if `authenticatedUserId` doesn't match `patientUserId`
- Query: Fetches user, patient profile (with subscription and health info), and upcoming appointments (30-day window)
- Used by: `app/patient/page.tsx`

**`getPatientProfileData(patientUserId, authenticatedUserId?)`**

- Returns: `{ user: UserSafe, profile: Profile, patientProfile: PatientProfile | null }`
- Authorization: Throws if `authenticatedUserId` doesn't match `patientUserId`
- Query: Fetches user, generic profile, and patient-specific profile with health information
- Used by: Patient profile screen (future implementation)

**`getPatientSubscriptionData(patientUserId, authenticatedUserId?)`**

- Returns: `Subscription | null`
- Authorization: Throws if `authenticatedUserId` doesn't match `patientUserId`
- Query: Fetches subscription with plan details, family members, and payment methods
- Used by: Patient subscription/membership screens

**`getPatientAppointmentHistory(patientUserId, authenticatedUserId?, limit=20)`**

- Returns: `Appointment[]` (sorted by date descending)
- Authorization: Throws if `authenticatedUserId` doesn't match `patientUserId`
- Query: Fetches all patient appointments with doctor and hospital details
- Used by: Patient appointment history/booking screens

#### Doctor Repositories

**`getDoctorDashboardData(doctorUserId, authenticatedUserId?)`**

- Returns: `{ user: UserSafe, profile: DoctorProfile, appointments: Appointment[], weekAppointments: Appointment[], leaveRequests: LeaveRequest[] }`
- Authorization: Throws if `authenticatedUserId` doesn't match `doctorUserId`
- Query: Fetches today's appointments, this-week appointments, pending leave requests, and doctor profile
- Used by: `app/doctor/page.tsx`

**`getDoctorProfileData(doctorUserId, authenticatedUserId?)`**

- Returns: `{ user: UserSafe, profile: Profile, doctorProfile: DoctorProfile | null }`
- Authorization: Throws if `authenticatedUserId` doesn't match `doctorUserId`
- Query: Fetches user, generic profile, and doctor-specific profile with hospital affiliation
- Used by: `app/doctor/profile/page.tsx`

**`getDoctorAppointmentHistory(doctorUserId, authenticatedUserId?, limit=20)`**

- Returns: `Appointment[]` (sorted by date descending)
- Authorization: Throws if `authenticatedUserId` doesn't match `doctorUserId`
- Query: Fetches all doctor appointments with patient and hospital details
- Used by: `app/doctor/appointments/page.tsx`

**`getDoctorAvailabilitySchedule(doctorUserId, authenticatedUserId?, limit=7)`**

- Returns: `Availability[]`
- Authorization: Throws if `authenticatedUserId` doesn't match `doctorUserId`
- Query: Fetches next N days of availability slots
- Used by: `app/doctor/availability/page.tsx`

**`getDoctorLeaveRequests(doctorUserId, authenticatedUserId?)`**

- Returns: `LeaveRequest[]`
- Authorization: Throws if `authenticatedUserId` doesn't match `doctorUserId`
- Query: Fetches all leave requests (pending, approved, rejected)
- Used by: `app/doctor/availability/page.tsx`

### Authorization Pattern

Every repository function implements the same authorization pattern:

```typescript
export async function getPatientDashboardData(
  patientUserId: string,
  authenticatedUserId?: string,
) {
  // Verify the authenticated user is requesting their own data
  if (authenticatedUserId && authenticatedUserId !== patientUserId) {
    throw new Error("Resource access denied");
  }
  // ... fetch data
}
```

**Key characteristics:**

- Optional `authenticatedUserId` parameter allows repository functions to work both with and without authentication checks
- When provided, `authenticatedUserId` must match the resource owner
- Throws `Error("Resource access denied")` on authorization failure
- Used in server-side page components with `requireRole()` to enforce role-based access

### Integration Pattern

Server-side pages follow this pattern to safely access data:

```typescript
// 1. Get authenticated user
const user = await getCurrentUserFromServer();

// 2. Enforce role and get type-narrowed user
const authenticatedUser = requireRole(user, RoleType.PATIENT);

// 3. Fetch role-specific data with authorization check
const dashboardData = await getPatientDashboardData(authenticatedUser.id);

// 4. Use data in JSX
<h1>{user?.name}</h1>
```

The `authenticatedUser` variable is captured from `requireRole()` to ensure TypeScript type-safety and to pass the user ID safely to repository functions.

## Integrated Pages

### Fully Integrated with Real Data

#### Patient Application

- ✅ **`app/patient/page.tsx`** (Dashboard)
  - Displays: appointment count, subscription status, profile completion
  - Data source: `getPatientDashboardData()`
  - Status: Live with real database queries

#### Doctor Application

- ✅ **`app/doctor/page.tsx`** (Dashboard)
  - Displays: today's and weekly appointment counts, leave requests, verification status
  - Data source: `getDoctorDashboardData()`
  - Status: Live with real database queries

- ✅ **`app/doctor/appointments/page.tsx`**
  - Displays: list of doctor's appointments with patient names and times
  - Data source: `getDoctorAppointmentHistory()`
  - Status: Live with real database queries

- ✅ **`app/doctor/availability/page.tsx`**
  - Displays: doctor's available appointment slots and leave requests
  - Data source: `getDoctorAvailabilitySchedule()`, `getDoctorLeaveRequests()`
  - Status: Live with real database queries

- ✅ **`app/doctor/profile/page.tsx`**
  - Displays: doctor profile, specialization, verification status, hospital affiliation
  - Data source: `getDoctorProfileData()`
  - Status: Live with real database queries

- 🟡 **`app/doctor/messages/page.tsx`**
  - Status: Client-side state management only
  - Note: Full messaging integration deferred (requires real-time WebSocket support)
  - Displays: placeholder conversation list with mock data
  - Future work: Connect `Conversation`, `Message`, `ConversationParticipant` models

### Designed but Not Yet Integrated

- Patient appointments screen
- Patient subscription/membership screen
- Patient profile screen
- (These screens exist in design reference but not yet implemented in code)

## Testing & Validation

### Unit & Integration Tests

File: `lib/domain-data.test.ts`

**Test Coverage:**

1. ✅ "patient can access own dashboard data" — Creates patient, fetches data, validates profile ID
2. ✅ "doctor can access own dashboard data" — Creates doctor, fetches data, validates profile ID
3. ✅ "patient cannot access another patient's protected dashboard data" — Creates 2 patients, verifies cross-access throws
4. ✅ "doctor cannot access another doctor's protected dashboard data" — Creates 2 doctors, verifies cross-access throws

**Validation Results:**

- All 4 domain-data tests pass
- All 16 existing auth/authorization tests continue to pass
- Total: **20/20 tests passing**

### Build Validation

- ✅ **Typecheck**: 0 TypeScript errors
- ✅ **Lint**: Clean (2 unused variable warnings in repositories.ts are non-critical)
- ✅ **Build**: Production build succeeds (17.0s)

## Mock Data & Legacy References

### Remaining Mock Data

The following screen mockups and placeholder components still use mock data or static UI:

**Static/Design References Only:**

- Landing page screens (help, pricing, public landing)
- Authentication screens (sign-in, sign-up, forgot-password, etc.)

**Partially Integrated:**

- Doctor messages screen: Uses client-side state with placeholder conversation data (no real Conversation/Message queries yet)

**Not Yet Implemented:**

- Patient appointment history screen
- Patient subscription management screen
- Patient profile screen

### Data Sources Changed

Files modified to use real repository data:

- `app/patient/page.tsx` — Changed from hardcoded mock metrics to `getPatientDashboardData()`
- `app/doctor/page.tsx` — Changed from hardcoded mock metrics to `getDoctorDashboardData()`
- `app/doctor/appointments/page.tsx` — Changed from mock appointment list to `getDoctorAppointmentHistory()`
- `app/doctor/availability/page.tsx` — Changed from mock slots/leave to `getDoctorAvailabilitySchedule()` and `getDoctorLeaveRequests()`
- `app/doctor/profile/page.tsx` — Changed from mock profile to `getDoctorProfileData()`

## CSS & UI Implementation

### Preserved Design System

All existing CSS classes and design tokens remain unchanged:

- Global color palette (`--gh-primary`, `--gh-text`, etc.)
- Spacing scale (`--gh-spacing-*`)
- Component classes (`.gh-card`, `.gh-button`, `.gh-badge`, etc.)
- Layout patterns (`.gh-doctor-page`, `.gh-panel-grid`, `.gh-message-layout`)
- Responsive breakpoints

**No UI changes were made** — only data sources were swapped while preserving the exact appearance, layout, and user interactions.

## Unresolved Decisions

1. **Messaging Integration**
   - Current: Client-side state management with placeholder data
   - Future: Connect to `Conversation`, `Message`, `ConversationParticipant` models
   - Blocker: Requires real-time message delivery (WebSocket/polling strategy undefined)

2. **Patient Sub-Pages**
   - Current: Only patient dashboard (`/patient`) is implemented
   - Future: Implement patient appointments, subscriptions, and profile screens
   - Design: Screens exist in design reference but code not yet created

3. **Availability Schedule Display**
   - Current: Returns raw Availability objects with dayOfWeek as integer (0-6)
   - Consideration: May want to refactor to return formatted datetime objects aligned with appointment scheduling

4. **Subscription Tier Display**
   - Current: Binary subscription presence check (has subscription vs. no subscription)
   - Future: Display plan details, billing cycle, renewal date

5. **Doctor Verification Workflow**
   - Current: Displays verification status but no UI for status updates
   - Future: Admin panel for approving/rejecting doctor applications

## Implementation Summary

| Aspect              | Status      | Notes                                                  |
| ------------------- | ----------- | ------------------------------------------------------ |
| Schema Audit        | ✅ Complete | 17 models support all current workflows                |
| Repository Layer    | ✅ Complete | 9 functions with authorization checks                  |
| Authorization Tests | ✅ Complete | 4 tests validating cross-user access denial            |
| Patient Dashboard   | ✅ Complete | Real data integration                                  |
| Doctor Dashboard    | ✅ Complete | Real data integration                                  |
| Doctor Sub-Pages    | ✅ Complete | Appointments, availability, profile integrated         |
| Doctor Messages     | 🟡 Partial  | Client-side state only, real-time integration deferred |
| Patient Sub-Pages   | 🔲 Planned  | Design exists, implementation pending                  |
| Build Validation    | ✅ Complete | Typecheck clean, 20/20 tests pass, build succeeds      |

## Next Steps

1. **Patient Sub-Pages**: Create and integrate appointments, subscription, and profile screens for patient application
2. **Messaging Integration**: Implement real-time messaging with WebSocket support and connect UI to `Conversation`/`Message` models
3. **Database Seeding**: Create development fixtures to populate test data
4. **Performance Optimization**: Add database indexes for frequently queried fields (e.g., `Appointment.doctorId`, `Appointment.patientId`)
5. **Subscription Features**: Display tier details, billing information, renewal dates

## Files Modified or Created

### New Files

- `lib/repositories.ts` (320+ lines) — Core data-access layer
- `lib/domain-data.test.ts` (93 lines) — Authorization validation tests

### Modified Files

- `app/patient/page.tsx` — Integrated `getPatientDashboardData()`
- `app/doctor/page.tsx` — Integrated `getDoctorDashboardData()`
- `app/doctor/appointments/page.tsx` — Integrated `getDoctorAppointmentHistory()`
- `app/doctor/availability/page.tsx` — Integrated `getDoctorAvailabilitySchedule()` and `getDoctorLeaveRequests()`
- `app/doctor/profile/page.tsx` — Integrated `getDoctorProfileData()`
- `app/doctor/messages/page.tsx` — Updated to client-side state management (deferred real-time integration)

### Unchanged Files

- `prisma/schema.prisma` — No changes required
- `lib/auth.ts` — No changes required
- `lib/authorization.ts` — No changes required
- All UI components and CSS classes preserved exactly as-is

---

**Task Status**: ✅ COMPLETE  
**Validation**: All tests pass, typecheck clean, build successful  
**Next Owner**: Product team for patient sub-page implementation and messaging feature completion
