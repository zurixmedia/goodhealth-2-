# Visual Fidelity Rules

## Purpose

This document defines the rules for implementing GoodHealth UI screens from visual references.

## Priority order when implementing a referenced screen

1. Supplied SVG reference
2. Master Product Blueprint
3. Design-system documentation
4. Existing reusable components
5. Technical constraints

If these sources appear to conflict, identify the conflict instead of silently choosing one.

## Visual fidelity principles

### MUST

- inspect the relevant SVG before implementation
- reproduce the layout faithfully
- reproduce spacing faithfully
- reproduce typography faithfully
- reproduce colors faithfully
- reproduce borders, radii, and shadows faithfully
- reproduce component proportions faithfully
- reproduce navigation placement faithfully
- reproduce mobile/desktop behavior shown in the reference
- reproduce visible states shown in the reference
- reproduce the information hierarchy shown in the reference

### MUST NOT

- invent a different visual design
- substitute a generic dashboard template
- redesign the page because another layout seems "better"
- add unnecessary cards
- add unnecessary buttons
- change navigation placement without justification
- invent components that aren't supported by the reference
- use a generic UI kit as the visual design
- approximate the design when the reference provides enough information

## Reference vs implementation

The SVG is the design reference.

Implementation should follow this process:

- Analyze the SVG reference.
- Identify visual structure.
- Identify reusable components.
- Implement with real HTML/CSS/framework components.
- Compare implementation against the reference.
- Correct discrepancies.

Do not use the SVG as a background image to fake the UI.
The UI must be real and interactive.

## Visual QA requirement

Every referenced screen must eventually go through:

- Reference SVG
- Implementation
- Screenshot/render
- Visual comparison
- Identify discrepancies
- Fix
- Compare again
- Visual verification

A referenced screen is not complete until it is visually verified.
