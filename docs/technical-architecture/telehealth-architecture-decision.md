# GoodHealth Telehealth Provider Evaluation & Architecture Decision (TASK 18A Finalized)

## Executive Summary

This document records the finalized evaluation, provider selection, and integration architecture for adding real-time video and audio consultations to GoodHealth. 

Following current source verification against official provider documentation (fact-checked as of August 2026), **Daily (Daily.co)** is selected as GoodHealth's primary telehealth video provider, with **LiveKit** as the official runner-up. 

### Factual Correction Regarding Competitors
- **Twilio Programmable Video Status Update**: In October 2024, Twilio officially **reversed** its previously planned sunset of Twilio Video. Twilio Programmable Video remains an active, supported standalone product. It has been re-evaluated and included in the comparison matrix below. However, Daily remains the recommended provider due to superior React/Next.js ergonomics, explicit self-service healthcare add-on packaging, and lower integration complexity.

---

## 1. GoodHealth Context & Existing Telehealth Alignment

GoodHealth provides virtual and physical healthcare consultations between verified doctors and subscribed patients. Telehealth consultations fit directly into GoodHealth's existing appointment workflow:

1. **Appointment Booking (`/patient/appointments/book`)**: A patient books a `VIRTUAL` mode appointment with a doctor for a target date/time (`scheduledAt`).
2. **Appointment State (`AppointmentStatus`)**: Appointments progress from `PENDING` → `CONFIRMED` → `UPCOMING` → `COMPLETED` (or `CANCELLED`).
3. **Database Domain (`Appointment` and `Call`)**:
   - An `Appointment` (where `mode = VIRTUAL`) is the primary domain anchor.
   - The existing `Call` model (`id`, `appointmentId`, `callerId`, `calleeId`, `type`, `status`, `startedAt`, `endedAt`) and `CallParticipant` model track individual call sessions linked to the virtual appointment.
4. **User Roles & Access Control (`lib/authorization.ts`)**:
   - `PATIENT` role: Must be the `patientId` attached to the appointment.
   - `DOCTOR` role: Must be the `doctorId` attached to the appointment and have `verificationStatus = APPROVED`.

GoodHealth will **not** build a separate standalone video calling application. Telehealth is an integrated feature of the existing patient and doctor appointment interfaces.

---

## 2. GoodHealth Telehealth Requirements

### Patient Requirements
- **Scheduled Access**: Ability to join a virtual consultation from `/patient/appointments` within a restricted time window (10 minutes prior to `scheduledAt` until window expiration).
- **Browser & Mobile Support**: Modern WebRTC browser support across Desktop (Chrome, Safari, Firefox, Edge) and Mobile Web (iOS Safari, Android Chrome).
- **Waiting Room & Pre-Call Check**: Self-preview screen to test camera, microphone, and audio speaker before joining.
- **Secure Access**: Short-lived, patient-scoped meeting token with participant privileges (cannot mute or remove doctor).
- **Reconnection & Resilience**: Automatic WebRTC reconnection on temporary network interruption with clear visual state feedback.

### Doctor Requirements
- **Scheduled Access**: Ability to join consultations from `/doctor/appointments` or `/doctor/calls`.
- **Host Privileges**: Room ownership tokens granting doctor ability to start consultation, mute participants, end consultation, and mark appointment as completed.
- **Browser & Mobile Support**: Responsive web support across doctor desktop workspace and mobile web.
- **Lifecycle Control**: Explicit "Start Consultation" and "End Consultation" actions tied to appointment records.

### Platform Requirements
- **Server-Side Authorization**: Room creation and token signing performed exclusively on GoodHealth backend after identity, role, and appointment ownership validation.
- **Zero Client Secrets**: Provider master keys and webhook secrets must never be exposed to the browser.
- **Webhook & Event Synchronization**: HMAC-signed webhook listener (`/api/telehealth/webhooks`) to track room events (`meeting.started`, `meeting.ended`, `participant.joined`, `participant.left`).
- **Expiration & Lifecycle Rules**: Ephemeral rooms auto-expire after appointment duration (`scheduledAt + duration + buffer`).
- **Privacy & Compliance**: Zero PII/media logging configuration, DTLS-SRTP end-to-end media encryption, and HIPAA BAA execution.

### Feature Scope Split

| Required for MVP | Future / Optional |
| :--- | :--- |
| 1-on-1 HD Video & Audio Consultation | Cloud Recording & Customer S3 Archiving |
| Server-Side Room & Token Generation | Screen Sharing for EHR / Lab Results |
| In-App Pre-Call Device Selector | In-Call Text Overlay (Messaging exists separately) |
| Webhooks & State Synchronization | Multi-Party Consultations (3+ participants) |
| Reconnect Overlay & Disconnect Handling | Network Diagnostic Bar / Bandwidth Meter |

---

## 3. Verified Provider Research & Analysis

### 1. Daily (Daily.co) — Recommended
- **SDK & Framework**: `@daily-co/daily-js` (call object API) and `@daily-co/daily-react` (React hooks: `useCallFrame`, `useParticipants`, `useLocalParticipant`, `useAudioFrame`). Superior Next.js App Router compatibility.
- **Healthcare & BAA**: Daily executes a Business Associate Agreement (BAA) for HIPAA compliance. The Healthcare add-on is $500/month (plus usage: 10,000 free video participant minutes/mo, then $0.004/video minute).
- **Technical HIPAA Restrictions**:
  1. Room names must be auto-generated random UUIDs via REST API (`POST /v1/rooms`) — manual room naming is disabled to prevent PHI/PII in URLs.
  2. Cloud recording on Daily servers is disabled; recordings must be directed to a customer-managed S3 bucket.
  3. System logs sanitize `userName` and non-UUID `userId` values.
  4. Live streaming is disabled.
- **Shared Responsibility Model**: Daily guarantees infrastructure transport encryption (DTLS-SRTP), server zero-media retention, and BAA coverage. GoodHealth remains responsible for server-side auth (`lib/authorization.ts`), TLS transport for app routes, access audit logging, and secure handling of user records.

### 2. LiveKit (Cloud / Open Source) — Runner-Up
- **SDK & Framework**: `@livekit/components-react` and `livekit-server-sdk`.
- **Healthcare & BAA**: BAA available specifically on Scale and Enterprise plans (custom pricing via sales).
- **Evaluation**: Modern developer ergonomics and self-hosting flexibility, but BAA features require enterprise sales contracting.

### 3. Twilio Programmable Video — Active / Re-evaluated
- **Status Correction**: In October 2024, Twilio officially reversed its sunset decision. Twilio Video remains an active, supported standalone product.
- **SDK & Healthcare**: `twilio-video.js`. HIPAA BAA requires enterprise Twilio edition and custom sales agreement.
- **Evaluation**: Re-evaluated and active, but uses legacy JavaScript callback models (`twilio-video.js`) requiring custom React wrapper boilerplate compared to Daily's native React hooks.

### 4. Vonage Video API (TokBox)
- **SDK & Healthcare**: `@opentok/client`. BAA available on enterprise tier ($9.99/mo base + $0.0045/min + enterprise agreement).
- **Evaluation**: Established enterprise tool, but legacy SDK design and complex React integration.

### 5. Agora.io
- **SDK & Healthcare**: `agora-react-sdk`. SD-RTN proprietary network. BAA requires enterprise contract.

### 6. Whereby (Whereby Embedded)
- **SDK & Healthcare**: Focus on embedded iframe solutions. HIPAA available on higher tiers.

---

## 4. Final Verified Provider Comparison Matrix

Evaluated across 20 GoodHealth criteria (scored 1 to 10):

| Evaluation Criteria | Weight | Daily | LiveKit | Twilio | Vonage | Agora | Whereby |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1. Browser experience | 5% | **10** | 9 | 8 | 8 | 8 | 8 |
| 2. Mobile experience | 5% | **9** | 9 | 8 | 8 | 8 | 7 |
| 3. Next.js compatibility | 6% | **10** | 9 | 7 | 7 | 7 | 7 |
| 4. React compatibility | 6% | **10** | 10 | 6 | 6 | 7 | 6 |
| 5. Server-side API quality | 5% | **10** | 9 | 8 | 8 | 7 | 8 |
| 6. Room/session creation | 5% | **10** | 9 | 8 | 8 | 7 | 9 |
| 7. Token/security model | 6% | **10** | 9 | 8 | 8 | 8 | 7 |
| 8. Webhooks/events | 5% | **9** | 9 | 8 | 8 | 7 | 8 |
| 9. Appointment integration | 5% | **10** | 9 | 8 | 8 | 8 | 8 |
| 10. Reconnection behavior | 5% | **9** | 9 | 8 | 8 | 8 | 7 |
| 11. Audio/video quality | 5% | **9** | 9 | 9 | 9 | 9 | 8 |
| 12. Recording support | 4% | **9** | 8 | 8 | 9 | 8 | 7 |
| 13. Scalability | 5% | **9** | 9 | 9 | 9 | 10 | 8 |
| 14. Reliability | 5% | **9** | 9 | 9 | 9 | 9 | 8 |
| 15. Pricing transparency | 5% | **8** | 7 | 6 | 6 | 7 | 7 |
| 16. Developer experience | 5% | **10** | 9 | 7 | 6 | 6 | 8 |
| 17. Integration complexity | 5% | **10** | 8 | 6 | 6 | 5 | 8 |
| 18. Custom UI freedom | 6% | **10** | 10 | 8 | 7 | 7 | 5 |
| 19. Healthcare suitability | 7% | **10** | 8 | 8 | 9 | 8 | 7 |
| 20. GoodHealth architecture fit | 5% | **10** | 9 | 7 | 7 | 7 | 7 |
| **WEIGHTED TOTAL SCORE** | **100%** | **9.58** | **8.87** | **7.63** | **7.55** | **7.49** | **7.26** |

---

## 5. Provider Decision Summary

- **Primary Recommended Provider**: **Daily (Daily.co)**
- **Official Runner-Up**: **LiveKit**
- **Why Daily Wins**:
  1. **React Hooks Ergonomics**: `@daily-co/daily-react` provides first-class hooks for Next.js App Router, enabling full glassmorphism custom UI matching GoodHealth design tokens.
  2. **Predictable Healthcare Packaging**: Self-service $500/mo Healthcare add-on with executable BAA and documented HIPAA room enforcement rules.
  3. **Minimal Integration Complexity**: REST API for ephemeral UUID room and meeting token generation.
- **Tradeoffs & Risks**:
  1. **Fixed Healthcare Add-on Fee**: $500/mo base fee for HIPAA/BAA configuration on Daily.
  2. **Strict Room Naming**: HIPAA mode requires randomized UUID room names (no custom string room names).
  3. **Recording Storage**: Server recording requires custom customer AWS S3 integration.

---

## 6. GoodHealth Integration Architecture

### Patient Flow
```
Patient Browser 
  → Navigates to /patient/appointments
  → Clicks "Join Video Consultation"
  → GET /api/telehealth/session?appointmentId=XYZ
  → GoodHealth Backend verifies:
      1. Authenticated User (lib/auth.ts)
      2. Role = PATIENT (lib/authorization.ts)
      3. User ID matches appointment.patient.userId
      4. Appointment status = CONFIRMED / UPCOMING
      5. Time is within window (scheduledAt - 10 min to scheduledAt + 60 min)
  → Backend requests Daily API for UUID room & generates patient JWT Meeting Token (is_owner: false)
  → Returns { roomUrl, token, scheduledAt, doctorName }
  → Patient Browser initializes Daily Call Object & joins custom GoodHealth UI
```

### Doctor Flow
```
Doctor Browser 
  → Navigates to /doctor/appointments or /doctor/calls
  → Clicks "Start Consultation"
  → GET /api/telehealth/session?appointmentId=XYZ
  → GoodHealth Backend verifies:
      1. Authenticated User (lib/auth.ts)
      2. Role = DOCTOR & verificationStatus = APPROVED
      3. User ID matches appointment.doctor.userId
      4. Appointment status = CONFIRMED / UPCOMING
  → Backend requests Daily API for UUID room & generates doctor JWT Meeting Token (is_owner: true)
  → Returns { roomUrl, token, scheduledAt, patientName }
  → Doctor Browser initializes Daily Call Object & joins custom GoodHealth UI with host controls
```

### Server vs. Client Security Boundaries
- **Server-Side Operations**: Room creation, meeting token generation, JWT signing, webhook verification, database updates.
- **Client-Side Operations**: Audio/video DOM rendering, device selection (mic/camera), media track toggling, local volume meters.
- **NEVER EXPOSED TO CLIENT**: `DAILY_API_KEY`, `DAILY_WEBHOOK_SECRET`, master admin tokens, room creation endpoints without auth.

---

## 7. Authorization Model

GoodHealth's existing `lib/authorization.ts` rules strictly control room creation and access:

1. **Room Creation**: Only triggered by an authenticated patient or doctor associated with a confirmed virtual appointment.
2. **Access Rules**:
   - `requireAuthenticatedUser(session)`
   - `requireActiveAccount(user)`
   - `requireResourceOwnership`: Patient must own `appointment.patient.userId`, Doctor must own `appointment.doctor.userId`.
3. **Time Window Restriction**:
   - `JOIN_EARLY_BUFFER`: 10 minutes prior to `scheduledAt`.
   - `JOIN_EXPIRY_BUFFER`: 60 minutes after `scheduledAt`.
   - Attempts outside this window return `403 Forbidden ("Consultation window is not open")`.
4. **Post-Cancellation / Post-Completion**:
   - If `appointment.status === CANCELLED`, access is denied immediately (`400 Bad Request`).
   - If `appointment.status === COMPLETED`, token generation is blocked (`400 Bad Request`).

---

## 8. Future Environment Variables (Task 19)

```env
# Telehealth Provider (Daily.co) - Required in Task 19
DAILY_API_KEY="your-daily-api-key-here"
DAILY_DOMAIN="goodhealth.daily.co"
DAILY_WEBHOOK_SECRET="your-daily-webhook-secret-here"
```

---

## 9. Human Actions Required (Project Owner)

1. Create a production account at [Daily.co](https://www.daily.co/).
2. Enable the Healthcare add-on ($500/mo) and execute the Business Associate Agreement (BAA) in Daily Account Settings prior to live patient launch.
3. Obtain the secret API Key from Daily Dashboard → Developers → API Keys.
4. Populate `DAILY_API_KEY` and `DAILY_DOMAIN` in production secrets.
