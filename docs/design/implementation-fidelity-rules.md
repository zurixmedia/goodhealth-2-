# Implementation Fidelity Rules

These rules define the expected behavior for any future GoodHealth screen implementation work that is based on the design references.

## Mandatory rules

- Every referenced screen must be implemented from its corresponding SVG.
- The agent must inspect the relevant SVG before implementing a screen.
- Do not invent visual components when the reference provides the component.
- Do not replace reference assets with generic assets.
- Do not substitute icons casually.
- Do not select fonts based solely on visual similarity.
- Do not alter spacing merely because another value seems more conventional.
- Do not simplify complex reference layouts.
- Do not treat mobile as a scaled desktop.
- Do not create unsupported screens.
- Do not remove elements visible in the reference.
- Do not add elements absent from the reference unless required by functionality or accessibility.
- Functional requirements may add necessary states, but the visual design should remain consistent with the reference.
- When something cannot be established from the references, document the uncertainty instead of guessing.

## Reference-first design rule

The implementation must preserve:

- the hierarchies visible in the reference
- the layout densities visible in the role and platform reference
- the rounded control geometry and alignment logic
- the core color palette observed in the SVGs
- the shell/navigation behavior visible in the relevant desktop and mobile screens

## Asset integrity rule

Do not:

- swap embedded vectors for arbitrary icon libraries
- substitute stock image placeholders
- reinterpret social auth or profile visuals with generic art
- use new decorative elements not present in the reference

## Typography rule

The repo contains no reliable evidence for a final exact font family. Therefore:

- do not claim an exact font match that is not supported by the SVGs
- do not change the application's font during design reference implementation
- do not select a font only because it looks similar in a browser preview
- treat any font decision as unresolved until the canonical source is confirmed

## Responsive rule

Responsive behavior must be derived from the actual desktop and mobile SVGs, not from a generic layout strategy. The implementation must respect the platform differences already visible in the references:

- mobile references are stacked and sequential
- desktop references are denser and shell-based
- the information model remains consistent, but the composition changes by platform

## Documentation rule

If a design detail is missing, ambiguous, or not visible in the reference:

- document it
- note the lack of evidence
- do not fill it with invention

## Final rule

The implementation should be visually faithful to the reference first, architecture-aware second, and only then convention-driven.
