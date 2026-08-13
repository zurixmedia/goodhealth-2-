# Screen-to-Reference Map

This map identifies the strongest reference pairing between product screens and the supplied SVG exports. It uses the existing architecture and manifest as guidance, but it does not invent screens that are not supported by the reference set.

## Mapped screen groups

| Product screen / screen group                                         | Reference SVG                                                 | Role    | Platform | Reference dimensions | Implementation status                                           | Visual confidence |
| --------------------------------------------------------------------- | ------------------------------------------------------------- | ------- | -------- | -------------------- | --------------------------------------------------------------- | ----------------- |
| Public landing / homepage marketing shell                             | `design-references/landing/Desktop Landing Page.svg`          | public  | desktop  | 1440 x 5428          | Reference matched to public marketing shell                     | High              |
| Public mobile landing marketing shell                                 | `design-references/landing/Mobile Landing Page.svg`           | public  | mobile   | 430 x 7459           | Reference matched to public mobile marketing shell              | High              |
| Patient desktop dashboard / workflow shell                            | `design-references/patient/desktop/Patient's POV Desktop.svg` | patient | desktop  | 55828 x 1815         | Reference matched to patient desktop dashboard and workflow set | High              |
| Patient mobile onboarding / booking / payments / profile workflow set | `design-references/patient/mobile/Patient's POV Mobile.svg`   | patient | mobile   | 19972 x 2417         | Reference matched to patient mobile patient journey set         | High              |
| Doctor desktop workflow shell and role management set                 | `design-references/doctor/desktop/Doctor's POV Desktop.svg`   | doctor  | desktop  | 34060 x 1784         | Reference matched to doctor desktop workflow shell              | Medium            |
| Doctor mobile appointment / communication / profile workflow set      | `design-references/doctor/mobile/Doctor's POV Mobile (1).svg` | doctor  | mobile   | 10916 x 2314         | Reference matched to doctor mobile workflow shell               | High              |

## Unmapped references

None. Every SVG in the current reference set is associated with a product role and platform by direct file placement and existing manifest evidence.

## Unclear / non-unique screen naming

The following references are multi-screen exports rather than single, uniquely named screen files. The SVGs themselves do not give a canonical route or screen name for every included frame:

- `Patient's POV Desktop.svg`
- `Patient's POV Mobile.svg`
- `Doctor's POV Desktop.svg`
- `Doctor's POV Mobile (1).svg`

The product screen mapping should therefore use the role/platform screen group rather than an invented exact route name.
