# Visual Validation Protocol

## Purpose

This protocol defines the repeatable process for comparing each future GoodHealth screen against its approved SVG reference. It is required before any screen can be marked as visually validated.

## Required viewport strategy

Use the reference's intended platform viewport:

- public desktop: 1440px wide
- public mobile: 430px wide
- patient desktop: desktop workflow width as defined by the SVG evidence and design-shell behaviour
- patient mobile: mobile device width aligned with the reference evidence
- doctor desktop: desktop workflow width aligned with the SVG evidence
- doctor mobile: mobile device width aligned with the SVG evidence

The viewport must be set to a realistic browser width and height for the target platform; the visual implementation cannot be accepted based solely on a generic browser default.

## Required comparison source

For each screen implementation, compare against the exact SVG reference documented in the screen-to-reference map. The exact reference must be identified before coding begins.

## What to validate

Check the following items against the SVG:

- viewport dimensions and proportions
- overall composition and frame alignment
- spacing between major sections
- element positions and row alignment
- widths, heights, and card proportions
- typography hierarchy and text block density
- button and input dimensions
- border radii and control shape
- border thickness and panel boundaries
- color fidelity to the approved palette
- navigation placement and shell layout
- card arrangement and data density
- icon placement and scale
- image or illustration placement where present
- mobile vs desktop composition differences

## Recording discrepancies

Discrepancies must be captured as specific, testable notes:

- missing element
- incorrect alignment
- incorrect radius
- incorrect spacing
- incorrect color
- incorrect typography scale
- incorrect shell treatment
- missing state treatment
- platform mismatch

Each discrepancy must map back to a concrete reference feature and should be corrected before re-running visual validation.

## Correction process

1. identify the exact discrepancy against the SVG;
2. confirm the issue against the architecture and UX docs;
3. adjust the implementation only in the conflicting area;
4. re-run the app at the matching viewport;
5. compare again against the same reference;
6. repeat until the discrepancy is resolved or the issue is documented as a blocker.

## Validation completion rule

A screen may be marked VISUALLY VALIDATED only when:

- the exact reference has been inspected;
- the layout matches the reference at the target platform viewport;
- the major spacing and geometry match the reference;
- the role-specific and platform-specific composition is preserved;
- all major discrepancies have been addressed and re-checked.

## Important limitation

The repo does not contain a reliable canonical production font or exact icon library metadata. That means visual validation must remain evidence-based and architecture-driven rather than claiming pixel-perfect reproduction without verified source evidence.
