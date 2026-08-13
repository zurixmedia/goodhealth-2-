# Reference Forensics

## Scope and evidence base

This document records direct evidence from the SVG files in the canonical design reference set under `design-references/`.

Verified files inspected:

- `design-references/landing/Desktop Landing Page.svg`
- `design-references/landing/Mobile Landing Page.svg`
- `design-references/patient/desktop/Patient's POV Desktop.svg`
- `design-references/patient/mobile/Patient's POV Mobile.svg`
- `design-references/doctor/desktop/Doctor's POV Desktop.svg`
- `design-references/doctor/mobile/Doctor's POV Mobile (1).svg`

All six are vector exports, not source authoring files. They are multi-screen or workflow compositions assembled from repeated groups, clip paths, masks, gradients, and nested SVG layers. They do not contain usable font-family declarations, @font-face blocks, embedded font files, or external font references.

## Reference inventory

### 1) design-references/landing/Desktop Landing Page.svg

- Role: public
- Platform: desktop
- Screen/page represented: public marketing landing page / conversion shell; exact route name not explicit in the SVG itself.
- SVG dimensions: 1440 x 5428
- ViewBox: 0 0 1440 5428
- Major layout regions: top navigation bar, promo/hero stack, feature/service sections, pricing and conversion blocks, CTA blocks, section separators, footer-like area.
- Major components visible: branded header shell, action buttons, information cards, pricing blocks, CTA rows, social/auth buttons conceptually implied by the same visual language.
- Typography evidence: text is present as rendered vector geometry and numerical label strings in the SVG, but no font-family or font-face information is present. No exact family is established from this file.
- Color evidence: light neutral background (#FBF8FF), blue primary actions (#0025BF), dark text (#1A1B24), neutral border (#747878), yellow accent (#FFC107). These colors appear repeatedly.
- Icon evidence: small utility icons, navigation markers, check-like and action markers; visual form is established, original icon library/source is not established.
- Image/illustration evidence: no identifiable external raster image references. The composition is layered vector shapes and interface blocks rather than photographic imagery.
- Spacing evidence: generous vertical rhythm with dense section spacing; buttons and cards use strong rounded geometry; content uses wide margins and clear block separation.
- Border/radius evidence: controls and cards use rounded corners, pill-like CTA forms; border strokes are visible in neutral gray.
- Shadow/elevation evidence: subtle to absent; elevation is created mainly by separation and contrast, not heavy shadows.
- Confidence level: High

### 2) design-references/landing/Mobile Landing Page.svg

- Role: public
- Platform: mobile
- Screen/page represented: public mobile landing page / marketing flow; exact route name not explicit in the SVG.
- SVG dimensions: 430 x 7459
- ViewBox: 0 0 430 7459
- Major layout regions: mobile header area, stacked hero section, feature blocks, pricing or plan cards, CTA stack, long-form marketing sections.
- Major components visible: compact hero modules, feature sections, CTA buttons, stacked cards, small icon blocks, action buttons, responsive marketing sectioning.
- Typography evidence: text is rendered as paths or static vector forms; no font-family, font-face, or letter-spacing declarations are present. No exact font family is recoverable.
- Color evidence: same core palette as desktop landing: pale background (#FBF8FF), blue actions (#0025BF), dark text (#1A1B24), gray borders (#747878), yellow accent (#FFC107).
- Icon evidence: small nav and feature icons; they are vector-based and embedded in the SVG; original library/source is not established.
- Image/illustration evidence: not a photographic asset set; no obvious external raster references; mostly vector-based interface and decorative blocks.
- Spacing evidence: mobile vertical stacking; padded sections and thinner content widths; large vertical rhythm between blocks.
- Border/radius evidence: strongly rounded controls and cards; pills and small rounded utility controls are common.
- Shadow/elevation evidence: minimal; separation is primarily from background contrast and borders.
- Confidence level: High

### 3) design-references/patient/desktop/Patient's POV Desktop.svg

- Role: patient
- Platform: desktop
- Screen/page represented: patient desktop dashboard/workflow shell; multiple patient-facing screens are embedded in one export. The SVG does not identify a single route name, but the manifest aligns it with patient desktop dashboard and booking/account flows.
- SVG dimensions: 55828 x 1815
- ViewBox: 0 0 55828 1815
- Major layout regions: a wide side-navigation shell, account/header row, top summary metrics, appointment table/list rows, card panels, form blocks, profile/payment sections, header components, repeated form and list widgets.
- Major components visible: patient dashboard shell, appointment list, summary cards, onboarding or booking question blocks, forms, status pills, profile/account widgets, analytics-type card layout.
- Typography evidence: no font-family or font-face declarations. The large shapes are paths and repeated text labels are generated as vector text; no exact family supported in the file.
- Color evidence: `#FBF8FF` background, `#0025BF` blue CTA and control emphasis, `#1A1B24` text, `#747878` neutral borders, `#FFC107` accent highlights, `#1877F2` for specific social or external-brand icon blocks; the value is not treated as a general product color beyond the UI component to which it belongs.
- Icon evidence: operational icons embedded as vector shapes; small status and control icons are present. Original library/source is not established.
- Image/illustration evidence: embedded vector shapes for avatars and social/auth marks; no external raster source is identified.
- Spacing evidence: desktop shell is wide and dense; repeated cards, tables, and workflow rows show clear row height and column spacing; margins and card padding are consistent.
- Border/radius evidence: strong rounded pills and soft card corners; neutral border strokes are used heavily.
- Shadow/elevation evidence: very light; panel separation is mostly via surfaces, borders, and spacing.
- Confidence level: High

### 4) design-references/patient/mobile/Patient's POV Mobile.svg

- Role: patient
- Platform: mobile
- Screen/page represented: patient mobile onboarding, booking, payments, subscription, and profile workflow set; exact individual routes not explicit in the file.
- SVG dimensions: 19972 x 2417
- ViewBox: 0 0 19972 2417
- Major layout regions: header row, stacked forms, segmented selection patterns, full-width CTA and action groups, card sections, onboarding and account setup screens, profile and subscription blocks, repeated state cards.
- Major components visible: welcome and onboarding flows, plan selection cards, multi-step form inputs, payment and checkout-like panels, status badges, profile and settings cards.
- Typography evidence: repeated text labels and headings are encoded as vector text or paths; no font-family, font-face, or letter-spacing declarations appear in the source. Exact family remains unestablished.
- Color evidence: pale app backgrounds, blue primary controls, dark text, neutral boundary lines, yellow accent emphasis, and social/google sign-in tiles; social colors are specific to sign-in components rather than a general brand palette.
- Icon evidence: social icons, status icons, navigation markers, and action marks are present as embedded vectors. The original icon source is not established.
- Image/illustration evidence: embedded vector app-icons and social credential marks; no external raster asset source identified.
- Spacing evidence: stacked screens with generous vertical spacing, card padding, and controlled form heights; the mobile layout is sequential and less dense than the desktop patient shell.
- Border/radius evidence: pill and rounded field structure is common; native app-style rounded controls dominate.
- Shadow/elevation evidence: subtle or absent; depth is conveyed by contrast, layering, and borders.
- Confidence level: High

### 5) design-references/doctor/desktop/Doctor's POV Desktop.svg

- Role: doctor
- Platform: desktop
- Screen/page represented: doctor desktop workflow shell and role-specific management screens; exact per-screen identification is not explicitly provided in the SVG itself.
- SVG dimensions: 34060 x 1784
- ViewBox: 0 0 34060 1784
- Major layout regions: wide shell navigation, workflow and data panels, list/table content, status/action controls, several consecutive role-specific frames in one canvas.
- Major components visible: dashboard navigation, appointment or patient management blocks, form/action rails, workflow clusters, profile or verification-like displays.
- Typography evidence: present as vector forms, but no font-family or font-face metadata appears. No exact font can be established.
- Color evidence: same baseline palette as the other references; light surfaces, blue actions, dark text, gray borders, and yellow cues appear across the workflow panels.
- Icon evidence: operational icons for workflow and profile states; embedded vector form is established, but the original icon library/source is not established.
- Image/illustration evidence: no external photo or illustration sources identified; repeated vector UI components dominate.
- Spacing evidence: role-specific, data-dense desktop composition with multiple columns and workflow grouping; denser than mobile doctor references.
- Border/radius evidence: rounded pills, soft panels, and segmented control styles are visible.
- Shadow/elevation evidence: very light, mostly structural separation rather than shadowed depth.
- Confidence level: Medium

### 6) design-references/doctor/mobile/Doctor's POV Mobile (1).svg

- Role: doctor
- Platform: mobile
- Screen/page represented: doctor mobile dashboard and workflow stack; exact individual screens are not named in the SVG itself.
- SVG dimensions: 10916 x 2314
- ViewBox: 0 0 10916 2314
- Major layout regions: stacked status cards, list items, appointment and patient summary cards, call or messaging elements, profile verification blocks, form inputs, communication states.
- Major components visible: compact cards, badges, patient data tiles, call/messaging states, profile verification and leave/availability states, repeated action surfaces.
- Typography evidence: vector text labels, no font-family declarations, no @font-face data, and no recoverable exact family information.
- Color evidence: same base palette as the rest of the reference set; blue accent actions, pale surfaces, dark text, neutral borders, and accent yellow highlight states are present.
- Icon evidence: vector status and action icons; visual form is established; original library/source is not established.
- Image/illustration evidence: embedded vector elements are present; no external raster image source is identifiable.
- Spacing evidence: compact cards and sequential workflow stacks; high information density for mobile, but still structured around stacked, readable panels.
- Border/radius evidence: soft rounded inputs and chips; consistent with the overall system.
- Shadow/elevation evidence: modest or absent; cards are separated by borders and whitespace.
- Confidence level: High

## Font forensics

### Direct evidence check

Inspecting the SVG source markup reveals:

- no `font-family` attributes on any text element or container
- no `@font-face` declarations
- no embedded font files or `data:` font payloads
- no `font-family` declarations in `<style>` blocks
- no `letter-spacing` declarations that could recover a specific family or type system
- no `font-size` declarations on text nodes in the exported pattern set; explicit text sizing is present only as numeric values in the path geometry or as style attributes where the file is not actually using a textual font declaration system

### Classification by reference

- `Desktop Landing Page.svg`: UNKNOWN
- `Mobile Landing Page.svg`: UNKNOWN
- `Patient's POV Desktop.svg`: UNKNOWN
- `Patient's POV Mobile.svg`: UNKNOWN
- `Doctor's POV Desktop.svg`: UNKNOWN
- `Doctor's POV Mobile (1).svg`: UNKNOWN

### Conclusion

The exact font family is not recoverable from these SVG exports. Typography characteristics are partially observable via layout proportions and text/pill sizing, but the exact family cannot be established without source design files or original font assets. The current SVG set does not provide sufficient evidence for an exact match.

## Icon forensics

### Significant icon patterns observed

- Google-style credential icon clusters in auth/social button components
- Facebook-style social icon blocks
- Apple-style or generic device icon blocks in auth flows
- navigation and utility icons on landing pages and workflow panels
- status/notification/selection icons in patient and doctor flows

### Classification of common icon treatment

- Many icons are built as embedded SVG paths, clipping groups, or small vector groups.
- Some are clearly not full external icon library assets; they are custom-drawn or assembled from repeated path geometry.
- No reference provides direct evidence of a source library identity such as Lucide, Heroicons, Material Icons, Font Awesome, or a known brand icon kit.

### Evidence-based statement

For all significant icons in the reference set, the correct statement is:

"Visual form is established; original icon library/source is not established."

### Recoverable characteristics

- Appearance: compact line- or fill-based UI symbols suitable for navigation, social auth, status, and call/action use
- Dimensions: mostly small icon buttons or compact utility marks, often 16-32 px scale inside larger forms or cards
- Stroke/fill behavior: mixed filled and stroked icon treatments appear; no single icon system is declared.
- Stroke width: often 1.5 px or near-variant in vector paths, but not globally standardized across all icons.
- Color: typically dark neutral #1A1B24 or blue #0025BF, with occasional yellow or social-brand colors when used in specialized components.

## Image / asset forensics

### Assets observed

- Auth social mark clusters (Google, Facebook, Apple-like symbol blocks)
- Generic circular avatar/profile shapes
- Decorative vector blocks for dashboard cards and callouts
- Action and notification icon components
- Background and panel surfaces built from solid fills and simple vector patterns

### Classification

- Embedded vector: yes, prominently used across all references
- Embedded raster image: not identified in the inspected references
- Externally referenced raster image: not identified in the inspected references
- External SVG: no direct references identified
- Logo/brand asset: the references do not provide a definitive product logo beyond simple branded blue action styling
- Illustration: no distinct brand illustration set identified
- Decorative asset: yes, in subtle vector blocks and UI pattern pieces
- Avatar/profile image: generic circular vector placeholders exist, but no real portrait asset is identified
- Icon: yes
- Background asset: not a photo-based background; backgrounds are flat or solid block fills
- Unknown: no source identity for the social icons and utility marks

### Reuse and fidelity assessment

- Reuse is possible only at the level of the exact vector shapes present in the reference file.
- Replacement with generic stock assets would reduce fidelity because the references are built from embedded custom vector interface blocks.
- No random stock imagery should be introduced.

## Color forensics

### Directly recoverable colors from the reference SVGs

- `#FBF8FF` — light app background / surface
- `#0025BF` — blue primary action / emphasis
- `#1A1B24` — dark text / icon / strong neutral
- `#747878` — border / neutral gray
- `#FFC107` — yellow accent / alert highlight
- `#1877F2` — Facebook-style blue in specific social icon examples
- Other credential colors (Google red / yellow / green / blue) appear as social sign-in component colors and should not be treated as general product tokens.

### Design-system comparison

- Primary brand blue: MATCH — `#0025BF`
- Light surface/background: MATCH — `#FBF8FF`
- Text primary: MATCH — `#1A1B24`
- Border/neutral: MATCH — `#747878`
- Accent/warning: MATCH — `#FFC107`
- Social-sign-in colors: PARTIAL / component-specific; not a general product palette

### Conflicts / cautions

- The social auth component colors are specific to the auth component and should not be generalized into the core brand palette.
- The SVG exports do not identify a production-brand document beyond these observed values; therefore the values are valid as evidence-based reference values, not as a final canonical brand spec.

## Spacing / geometry forensics

### Observed characteristics

- Landing/public screens use broad section spacing and large vertical rhythm.
- Mobile references maintain stacked vertical sectioning and full-width blocks.
- Desktop patient and doctor screens show a denser shell and information arrangement.
- Buttons and inputs are strongly rounded, with pills and circular avatars being common.
- Control borders are visible but light; no heavily elevated shadow system is used.
- The SVGs consistently show block elements with clear internal padding and strong separation.

### Measurable evidence from the exported files

- `Desktop Landing Page.svg` uses a fixed 1440 px canvas and strong vertical scroll structure.
- `Mobile Landing Page.svg` uses a narrow 430 px canvas, with stacked full-width action and information blocks.
- `Patient's POV Mobile.svg` uses a 19972 x 2417 canvas, confirming a wide multi-frame composition rather than a single-screen export.
- `Patient's POV Desktop.svg` uses a 55828 x 1815 canvas, confirming a broad multi-panel multi-screen export.
- `Doctor's POV Mobile (1).svg` and `Doctor's POV Desktop.svg` similarly show multi-screen or workflow-assembly exports with repeated UI cards and panels.

### Conclusion

The references support a consistent system of softened corners, dense card groupings, and consistent neutral paddings; they do not prove a final exact design token scale beyond the visible values already stated.

## Responsive forensics

### Fixed across desktop and mobile

- visual hierarchy remains light, clean, and clinical
- blue CTA emphasis remains consistent
- pale app surfaces remain consistent
- neutral borders and dark text remain consistent
- rounded control geometry remains consistent

### What changes between desktop and mobile

- Public marketing: desktop uses wide hero and multi-column section layouts; mobile uses stacked blocks.
- Patient app: desktop uses sidebar and data-dense multi-column workflows; mobile uses a sequential stacked flow.
- Doctor app: desktop uses shell-based workflow density; mobile uses compact stacked cards and action states.

### Evidence-informed statement

These references do not support a simple “mobile is a scaled desktop” interpretation. The actual platforms show different layout intent, not only a different size. Mobile is flow-led and stacked; desktop is shell-led and data-dense.

## Visual authority decision status

- font: UNRESOLVED
- colors: CONFIRMED (for observed core palette)
- icons: PARTIALLY CONFIRMED (visual form established; original source not established)
- imagery: PARTIALLY CONFIRMED (embedded vector blocks; no external source established)
- spacing: PARTIALLY CONFIRMED
- typography: PARTIALLY CONFIRMED (observable sizes/structure; exact typeface unresolved)
- radii: CONFIRMED by repeated rounded geometry
- shadows: PARTIALLY CONFIRMED (minimal or absent; no heavy shadow system established)
- responsive behavior: CONFIRMED for platform-level patterns and adaptations
- brand assets: PARTIALLY CONFIRMED (core color and layout evidence only; exact logo/asset source not established)

## Final assessment

The reference files provide strong evidence for the product's visual grammar, but they do not provide an exact production font family, a definitive icon library origin, or an authoritative brand asset set. The safest implementation stance is to use the SVGs as the direct visual authority for layout and component structure while treating unresolved type and asset-source decisions as open until a canonical source is supplied.
