# Design Tokens

The GoodHealth design token source is centralized in `lib/design-system/tokens.ts`.

## Colors

- background: `#F7F5FB`
- surface: `#FBF8FF`
- surfaceStrong: `#FFFFFF`
- primary: `#0025BF`
- primaryHover: `#001E9A`
- primarySoft: `#E9EEFF`
- secondary: `#0F172A`
- accent: `#FFC107`
- text: `#1A1B24`
- textMuted: `#5B6072`
- border: `#747878`
- divider: `#E9EEF5`
- success: `#1F9D67`
- warning: `#D97706`
- error: `#C62828`
- info: `#2563EB`

## Typography

- fontFamily uses a safe system stack because the production font is unresolved in the references.
- heading, body, label, and caption scales are defined in the token file.

## Spacing / Radius / Shadow

- spacing scale: xs, sm, md, lg, xl, xxl, xxxl
- radius: sm, md, lg, xl, pill
- shadows: sm, md

These values are reflected in CSS variables in `app/globals.css`.
