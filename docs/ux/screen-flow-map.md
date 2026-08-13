# Screen Flow Map

## Screen and transition model

| From              | Trigger                    | To                                   | Auth Required | Role                   | Evidence                             | Confidence |
| ----------------- | -------------------------- | ------------------------------------ | ------------- | ---------------------- | ------------------------------------ | ---------- |
| `/`               | Click sign in              | `/auth/sign-in`                      | No            | Public                 | route architecture + landing CTA     | Confirmed  |
| `/`               | Click sign up              | `/auth/sign-up`                      | No            | Public                 | route architecture + landing CTA     | Confirmed  |
| `/`               | View pricing               | `/pricing`                           | No            | Public                 | architecture                         | Confirmed  |
| `/`               | View help                  | `/help`                              | No            | Public                 | architecture                         | Confirmed  |
| `/auth/sign-in`   | Submit valid credentials   | role-aware app root                  | Yes           | Any authenticated role | auth foundation + route architecture | Confirmed  |
| `/auth/sign-in`   | Submit invalid credentials | same screen with validation error    | No            | Public                 | auth UX requirement                  | Confirmed  |
| `/auth/sign-up`   | Submit valid registration  | auth success or onboarding boundary  | No            | Public                 | auth foundation                      | Confirmed  |
| `/auth/sign-up`   | Duplicate account          | same screen with error               | No            | Public                 | auth implementation                  | Confirmed  |
| `/patient/*`      | unauthenticated access     | redirect to sign-in or auth boundary | Yes           | Patient required       | authz implementation                 | Confirmed  |
| `/doctor/*`       | unauthenticated access     | redirect to sign-in or auth boundary | Yes           | Doctor required        | authz implementation                 | Confirmed  |
| `/patient/*`      | wrong role                 | forbidden/redirect                   | Yes           | Patient required       | authz implementation                 | Confirmed  |
| `/doctor/*`       | wrong role                 | forbidden/redirect                   | Yes           | Doctor required        | authz implementation                 | Confirmed  |
| `/patient/*`      | logout                     | `/` or auth landing                  | Yes           | Patient                | auth flow + route architecture       | Confirmed  |
| `/doctor/*`       | logout                     | `/` or auth landing                  | Yes           | Doctor                 | auth flow + route architecture       | Confirmed  |
| patient dashboard | navigate to appointments   | patient appointment screens          | Yes           | Patient                | patient reference + architecture     | Confirmed  |
| patient dashboard | navigate to profile        | patient profile screens              | Yes           | Patient                | patient reference + architecture     | Confirmed  |
| patient dashboard | navigate to subscription   | subscription screens                 | Yes           | Patient                | patient reference + architecture     | Confirmed  |
| doctor dashboard  | navigate to appointments   | doctor appointment screens           | Yes           | Doctor                 | doctor reference + architecture      | Confirmed  |
| doctor dashboard  | navigate to messaging      | conversation/call screens            | Yes           | Doctor                 | doctor reference + architecture      | Confirmed  |
| doctor dashboard  | navigate to profile        | doctor profile screens               | Yes           | Doctor                 | doctor reference + architecture      | Confirmed  |

## Transition notes

- Only transitions supported by the route architecture or auth foundation are considered confirmed.
- Some deeper patient and doctor screen transitions are inferred from reference patterns and domain models, not fully specified by route files.
- Final transitions for booking, messaging, call joining, and payment provider flows remain partially inferred until implementation and provider decisions are made.
